"""Europe-restricted GPS tracker (Python edition).

Architecture:
  - Flask serves a Leaflet UI bounded to the European continent.
  - The browser supplies high-precision coordinates via the W3C Geolocation
    API. Each fix is validated, smoothed with an exponential filter, and
    stored as a track on the server.
  - When the browser refuses to share location, the server falls back to
    IP-based geolocation against ip-api.com (free, no key).
"""

from __future__ import annotations

import math
import threading
import time
from collections import deque
from dataclasses import dataclass, field, asdict
from typing import Deque, Optional

import requests
from flask import Flask, jsonify, render_template, request


# Europe bounding box (lat_min, lat_max, lon_min, lon_max).
# Covers Iceland through the Urals and Cyprus through Svalbard.
EUROPE_BOUNDS = (34.5, 71.5, -25.0, 45.0)

# Earth radius in metres (WGS-84 mean).
EARTH_R = 6_371_008.8


def in_europe(lat: float, lon: float) -> bool:
    lo_lat, hi_lat, lo_lon, hi_lon = EUROPE_BOUNDS
    return lo_lat <= lat <= hi_lat and lo_lon <= lon <= hi_lon


def haversine_m(a_lat: float, a_lon: float, b_lat: float, b_lon: float) -> float:
    """Great-circle distance between two WGS-84 points, in metres."""
    p1, p2 = math.radians(a_lat), math.radians(b_lat)
    dp = math.radians(b_lat - a_lat)
    dl = math.radians(b_lon - a_lon)
    h = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * EARTH_R * math.asin(math.sqrt(h))


@dataclass
class Fix:
    lat: float
    lon: float
    accuracy_m: float
    speed_mps: Optional[float]
    heading_deg: Optional[float]
    ts: float = field(default_factory=time.time)
    source: str = "browser"

    def as_dict(self) -> dict:
        d = asdict(self)
        return d


class Track:
    """Thread-safe rolling track with an exponential position filter."""

    def __init__(self, max_points: int = 5_000) -> None:
        self._lock = threading.Lock()
        self._points: Deque[Fix] = deque(maxlen=max_points)
        self._smoothed: Optional[Fix] = None
        self._distance_m: float = 0.0

    def append(self, fix: Fix) -> Fix:
        with self._lock:
            smoothed = self._smooth(fix)
            if self._points:
                last = self._points[-1]
                self._distance_m += haversine_m(last.lat, last.lon, smoothed.lat, smoothed.lon)
            self._points.append(smoothed)
            self._smoothed = smoothed
            return smoothed

    def _smooth(self, fix: Fix) -> Fix:
        if self._smoothed is None:
            return fix
        # Trust the new fix more when its accuracy is tight.
        # alpha in [0.15, 0.85].
        a = max(0.15, min(0.85, 30.0 / max(fix.accuracy_m, 1.0)))
        lat = a * fix.lat + (1 - a) * self._smoothed.lat
        lon = a * fix.lon + (1 - a) * self._smoothed.lon
        return Fix(
            lat=lat,
            lon=lon,
            accuracy_m=fix.accuracy_m,
            speed_mps=fix.speed_mps,
            heading_deg=fix.heading_deg,
            ts=fix.ts,
            source=fix.source,
        )

    def snapshot(self) -> dict:
        with self._lock:
            return {
                "points": [p.as_dict() for p in self._points],
                "current": self._smoothed.as_dict() if self._smoothed else None,
                "distance_m": round(self._distance_m, 2),
                "count": len(self._points),
            }

    def clear(self) -> None:
        with self._lock:
            self._points.clear()
            self._smoothed = None
            self._distance_m = 0.0


def ip_geolocate(ip: str) -> Optional[Fix]:
    """Fall back to IP geolocation via ip-api.com (no key, ~45 req/min)."""
    try:
        url = f"http://ip-api.com/json/{ip}?fields=status,lat,lon,country,countryCode"
        r = requests.get(url, timeout=4)
        data = r.json()
        if data.get("status") != "success":
            return None
        lat, lon = float(data["lat"]), float(data["lon"])
        if not in_europe(lat, lon):
            return None
        # IP geolocation is coarse; advertise a realistic accuracy.
        return Fix(lat=lat, lon=lon, accuracy_m=25_000.0, speed_mps=None,
                   heading_deg=None, source=f"ip:{data.get('countryCode', '??')}")
    except (requests.RequestException, ValueError, KeyError):
        return None


track = Track()
app = Flask(__name__, static_folder="static", template_folder="templates")


@app.get("/")
def index():
    return render_template("index.html")


@app.post("/api/fix")
def submit_fix():
    payload = request.get_json(silent=True) or {}
    try:
        lat = float(payload["lat"])
        lon = float(payload["lon"])
    except (KeyError, TypeError, ValueError):
        return jsonify(error="lat/lon required"), 400

    if not in_europe(lat, lon):
        return jsonify(error="position outside European bounds",
                       bounds=EUROPE_BOUNDS), 422

    fix = Fix(
        lat=lat,
        lon=lon,
        accuracy_m=float(payload.get("accuracy", 50.0)),
        speed_mps=payload.get("speed"),
        heading_deg=payload.get("heading"),
        source=payload.get("source", "browser"),
    )
    smoothed = track.append(fix)
    return jsonify(ok=True, smoothed=smoothed.as_dict())


@app.get("/api/fallback")
def fallback():
    ip = request.headers.get("X-Forwarded-For", request.remote_addr or "").split(",")[0].strip()
    if ip in ("", "127.0.0.1", "::1"):
        ip = ""  # let ip-api detect the caller
    fix = ip_geolocate(ip)
    if not fix:
        return jsonify(error="no IP-based fix available in Europe"), 404
    smoothed = track.append(fix)
    return jsonify(smoothed.as_dict())


@app.get("/api/track")
def get_track():
    return jsonify(track.snapshot())


@app.post("/api/clear")
def clear_track():
    track.clear()
    return jsonify(ok=True)


@app.get("/api/bounds")
def get_bounds():
    lo_lat, hi_lat, lo_lon, hi_lon = EUROPE_BOUNDS
    return jsonify(southWest=[lo_lat, lo_lon], northEast=[hi_lat, hi_lon])


if __name__ == "__main__":
    print("[gps-py] http://127.0.0.1:8000")
    app.run(host="0.0.0.0", port=8000, debug=False)
