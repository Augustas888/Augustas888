// EuroTrack — C++17 edition.
//
// A self-contained HTTP server that mirrors the Python implementation:
//   * Serves the Leaflet UI from web/.
//   * Accepts browser geolocation fixes via POST /api/fix.
//   * Falls back to IP-based geolocation via GET /api/fallback (ip-api.com).
//   * Validates that every fix lies inside a European bounding box.
//   * Smooths positions with an accuracy-weighted exponential filter.
//
// Dependencies (fetched by CMake): cpp-httplib, nlohmann/json.

#include <httplib.h>
#include <nlohmann/json.hpp>

#include <algorithm>
#include <atomic>
#include <chrono>
#include <cmath>
#include <cstdlib>
#include <deque>
#include <fstream>
#include <iostream>
#include <mutex>
#include <optional>
#include <sstream>
#include <string>

using json = nlohmann::json;

namespace eurotrack {

// (lat_min, lat_max, lon_min, lon_max).
struct Bounds {
  double lat_min = 34.5;
  double lat_max = 71.5;
  double lon_min = -25.0;
  double lon_max = 45.0;
  bool contains(double lat, double lon) const {
    return lat >= lat_min && lat <= lat_max && lon >= lon_min && lon <= lon_max;
  }
};

constexpr double kEarthRadiusM = 6'371'008.8;

double haversine_m(double a_lat, double a_lon, double b_lat, double b_lon) {
  auto rad = [](double d) { return d * M_PI / 180.0; };
  double p1 = rad(a_lat), p2 = rad(b_lat);
  double dp = rad(b_lat - a_lat), dl = rad(b_lon - a_lon);
  double h = std::sin(dp / 2) * std::sin(dp / 2) +
             std::cos(p1) * std::cos(p2) * std::sin(dl / 2) * std::sin(dl / 2);
  return 2 * kEarthRadiusM * std::asin(std::sqrt(h));
}

struct Fix {
  double lat = 0.0;
  double lon = 0.0;
  double accuracy_m = 50.0;
  std::optional<double> speed_mps;
  std::optional<double> heading_deg;
  double ts = 0.0;
  std::string source = "browser";

  json to_json() const {
    json j = {
        {"lat", lat},
        {"lon", lon},
        {"accuracy_m", accuracy_m},
        {"ts", ts},
        {"source", source},
    };
    j["speed_mps"] = speed_mps.has_value() ? json(*speed_mps) : json(nullptr);
    j["heading_deg"] = heading_deg.has_value() ? json(*heading_deg) : json(nullptr);
    return j;
  }
};

double now_seconds() {
  using namespace std::chrono;
  return duration<double>(system_clock::now().time_since_epoch()).count();
}

class Track {
 public:
  static constexpr std::size_t kMaxPoints = 5'000;

  Fix append(Fix incoming) {
    std::lock_guard<std::mutex> lk(mu_);
    Fix smoothed = smooth_(incoming);
    if (!points_.empty()) {
      const Fix& last = points_.back();
      distance_m_ += haversine_m(last.lat, last.lon, smoothed.lat, smoothed.lon);
    }
    points_.push_back(smoothed);
    if (points_.size() > kMaxPoints) points_.pop_front();
    last_ = smoothed;
    return smoothed;
  }

  json snapshot() const {
    std::lock_guard<std::mutex> lk(mu_);
    json arr = json::array();
    for (const auto& p : points_) arr.push_back(p.to_json());
    return {
        {"points", arr},
        {"current", last_ ? last_->to_json() : json(nullptr)},
        {"distance_m", std::round(distance_m_ * 100.0) / 100.0},
        {"count", points_.size()},
    };
  }

  void clear() {
    std::lock_guard<std::mutex> lk(mu_);
    points_.clear();
    last_.reset();
    distance_m_ = 0.0;
  }

 private:
  Fix smooth_(const Fix& f) {
    if (!last_) return f;
    double a = std::clamp(30.0 / std::max(f.accuracy_m, 1.0), 0.15, 0.85);
    Fix s = f;
    s.lat = a * f.lat + (1 - a) * last_->lat;
    s.lon = a * f.lon + (1 - a) * last_->lon;
    return s;
  }

  mutable std::mutex mu_;
  std::deque<Fix> points_;
  std::optional<Fix> last_;
  double distance_m_ = 0.0;
};

std::optional<Fix> ip_geolocate(const std::string& ip, const Bounds& bounds) {
  httplib::Client cli("http://ip-api.com");
  cli.set_connection_timeout(4, 0);
  cli.set_read_timeout(4, 0);
  std::string path = "/json/" + ip + "?fields=status,lat,lon,countryCode";
  auto res = cli.Get(path.c_str());
  if (!res || res->status != 200) return std::nullopt;
  try {
    json j = json::parse(res->body);
    if (j.value("status", "") != "success") return std::nullopt;
    double lat = j.at("lat").get<double>();
    double lon = j.at("lon").get<double>();
    if (!bounds.contains(lat, lon)) return std::nullopt;
    Fix f;
    f.lat = lat;
    f.lon = lon;
    f.accuracy_m = 25'000.0;
    f.ts = now_seconds();
    f.source = "ip:" + j.value("countryCode", std::string("??"));
    return f;
  } catch (const std::exception&) {
    return std::nullopt;
  }
}

}  // namespace eurotrack

int main() {
  using namespace eurotrack;

  Bounds bounds;
  Track track;

  httplib::Server srv;
  srv.set_mount_point("/static", EUROTRACK_WEB_DIR "/static");

  srv.Get("/", [](const httplib::Request&, httplib::Response& res) {
    std::ifstream f(EUROTRACK_WEB_DIR "/index.html");
    if (!f) { res.status = 500; res.set_content("missing index.html", "text/plain"); return; }
    std::stringstream ss; ss << f.rdbuf();
    res.set_content(ss.str(), "text/html; charset=utf-8");
  });

  srv.Get("/api/bounds", [&bounds](const httplib::Request&, httplib::Response& res) {
    json j = {
        {"southWest", {bounds.lat_min, bounds.lon_min}},
        {"northEast", {bounds.lat_max, bounds.lon_max}},
    };
    res.set_content(j.dump(), "application/json");
  });

  srv.Post("/api/fix", [&](const httplib::Request& req, httplib::Response& res) {
    json body;
    try { body = json::parse(req.body); }
    catch (const std::exception&) {
      res.status = 400; res.set_content(R"({"error":"invalid JSON"})", "application/json"); return;
    }
    if (!body.contains("lat") || !body.contains("lon")) {
      res.status = 400; res.set_content(R"({"error":"lat/lon required"})", "application/json"); return;
    }
    Fix f;
    f.lat = body["lat"].get<double>();
    f.lon = body["lon"].get<double>();
    f.accuracy_m = body.value("accuracy", 50.0);
    if (body.contains("speed") && !body["speed"].is_null())
      f.speed_mps = body["speed"].get<double>();
    if (body.contains("heading") && !body["heading"].is_null())
      f.heading_deg = body["heading"].get<double>();
    f.source = body.value("source", std::string("browser"));
    f.ts = now_seconds();

    if (!bounds.contains(f.lat, f.lon)) {
      res.status = 422;
      res.set_content(R"({"error":"position outside European bounds"})", "application/json");
      return;
    }
    Fix smoothed = track.append(f);
    json out = {{"ok", true}, {"smoothed", smoothed.to_json()}};
    res.set_content(out.dump(), "application/json");
  });

  srv.Get("/api/fallback", [&](const httplib::Request& req, httplib::Response& res) {
    std::string ip;
    if (req.has_header("X-Forwarded-For")) {
      ip = req.get_header_value("X-Forwarded-For");
      auto comma = ip.find(',');
      if (comma != std::string::npos) ip = ip.substr(0, comma);
    } else {
      ip = req.remote_addr;
    }
    if (ip == "127.0.0.1" || ip == "::1") ip.clear();  // let ip-api detect

    auto fix = ip_geolocate(ip, bounds);
    if (!fix) {
      res.status = 404;
      res.set_content(R"({"error":"no IP-based fix available in Europe"})", "application/json");
      return;
    }
    Fix smoothed = track.append(*fix);
    res.set_content(smoothed.to_json().dump(), "application/json");
  });

  srv.Get("/api/track", [&](const httplib::Request&, httplib::Response& res) {
    res.set_content(track.snapshot().dump(), "application/json");
  });

  srv.Post("/api/clear", [&](const httplib::Request&, httplib::Response& res) {
    track.clear();
    res.set_content(R"({"ok":true})", "application/json");
  });

  const char* host = "0.0.0.0";
  int port = 8001;
  if (const char* p = std::getenv("EUROTRACK_PORT")) port = std::atoi(p);

  std::cout << "[gps-cpp] http://127.0.0.1:" << port << "\n";
  srv.listen(host, port);
  return 0;
}
