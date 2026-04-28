// EuroTrack frontend.
// Streams browser geolocation fixes to /api/fix and renders a polyline.
// Falls back to /api/fallback (server-side IP geolocation) if the user
// declines the permission prompt.

const $ = (id) => document.getElementById(id);
const fmt = (n, d = 5) => (n == null || Number.isNaN(n) ? "—" : Number(n).toFixed(d));
const fmtMeters = (m) => (m == null ? "—" : m < 1000 ? `${m.toFixed(1)} m` : `${(m/1000).toFixed(2)} km`);
const fmtSpeed = (mps) => (mps == null ? "—" : `${(mps * 3.6).toFixed(1)} km/h`);
const fmtHeading = (d) => (d == null ? "—" : `${d.toFixed(0)}°`);

let map, userMarker, accuracyCircle, polyline, watchId = null;
let bounds = null;

async function init() {
  const res = await fetch("/api/bounds");
  bounds = await res.json();
  const sw = L.latLng(...bounds.southWest);
  const ne = L.latLng(...bounds.northEast);
  const europe = L.latLngBounds(sw, ne);

  map = L.map("map", {
    center: europe.getCenter(),
    zoom: 4,
    minZoom: 3,
    maxBounds: europe.pad(0.05),
    maxBoundsViscosity: 0.9,
    zoomControl: false,
    worldCopyJump: false,
  });
  L.control.zoom({ position: "bottomright" }).addTo(map);

  L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    {
      attribution:
        '© <a href="https://www.openstreetmap.org/copyright">OSM</a> · ' +
        '© <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: "abcd",
      maxZoom: 19,
    }
  ).addTo(map);

  map.fitBounds(europe);

  polyline = L.polyline([], {
    color: "#38bdf8",
    weight: 4,
    opacity: 0.9,
    lineJoin: "round",
  }).addTo(map);

  $("start").addEventListener("click", start);
  $("stop").addEventListener("click", stop);
  $("clear").addEventListener("click", clearTrack);
}

async function start() {
  $("sta").textContent = "requesting…";
  if (!("geolocation" in navigator)) {
    $("sta").textContent = "Geolocation API unavailable";
    return useFallback();
  }
  $("start").disabled = true;
  $("stop").disabled = false;

  watchId = navigator.geolocation.watchPosition(
    onFix,
    onError,
    { enableHighAccuracy: true, maximumAge: 1000, timeout: 10_000 }
  );
}

function stop() {
  if (watchId != null) navigator.geolocation.clearWatch(watchId);
  watchId = null;
  $("start").disabled = false;
  $("stop").disabled = true;
  $("sta").textContent = "stopped";
}

async function clearTrack() {
  await fetch("/api/clear", { method: "POST" });
  polyline.setLatLngs([]);
  if (userMarker) { map.removeLayer(userMarker); userMarker = null; }
  if (accuracyCircle) { map.removeLayer(accuracyCircle); accuracyCircle = null; }
  $("dst").textContent = "0 m";
  $("sta").textContent = "cleared";
}

async function onFix(pos) {
  const c = pos.coords;
  const body = {
    lat: c.latitude,
    lon: c.longitude,
    accuracy: c.accuracy,
    speed: Number.isFinite(c.speed) ? c.speed : null,
    heading: Number.isFinite(c.heading) ? c.heading : null,
    source: "browser",
  };
  const r = await fetch("/api/fix", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (r.status === 422) {
    $("sta").textContent = "outside Europe — fix rejected";
    return;
  }
  if (!r.ok) {
    $("sta").textContent = `server error ${r.status}`;
    return;
  }
  const data = await r.json();
  paintFix(data.smoothed, c.speed, c.heading);
  await refreshTrack();
  $("sta").textContent = "tracking";
}

function onError(err) {
  console.warn("geolocation error", err);
  $("sta").textContent = `denied (${err.code}) — using IP fallback`;
  useFallback();
}

async function useFallback() {
  const r = await fetch("/api/fallback");
  if (!r.ok) {
    $("sta").textContent = "fallback failed";
    return;
  }
  const fix = await r.json();
  paintFix(fix, null, null);
  await refreshTrack();
}

function paintFix(fix, speed, heading) {
  const ll = L.latLng(fix.lat, fix.lon);
  if (!userMarker) {
    userMarker = L.marker(ll, {
      icon: L.divIcon({
        className: "user-icon",
        html: '<div class="user-marker"></div>',
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      }),
    }).addTo(map);
  } else {
    userMarker.setLatLng(ll);
  }

  if (!accuracyCircle) {
    accuracyCircle = L.circle(ll, {
      radius: fix.accuracy_m,
      color: "#38bdf8",
      weight: 1,
      fillColor: "#38bdf8",
      fillOpacity: 0.08,
    }).addTo(map);
  } else {
    accuracyCircle.setLatLng(ll).setRadius(fix.accuracy_m);
  }

  if (map.getZoom() < 12 && fix.source === "browser") map.setView(ll, 15);
  else map.panTo(ll);

  $("lat").textContent = fmt(fix.lat, 6);
  $("lon").textContent = fmt(fix.lon, 6);
  $("acc").textContent = fmtMeters(fix.accuracy_m);
  $("spd").textContent = fmtSpeed(speed);
  $("hdg").textContent = fmtHeading(heading);
  $("src").textContent = fix.source;
}

async function refreshTrack() {
  const r = await fetch("/api/track");
  const t = await r.json();
  polyline.setLatLngs(t.points.map((p) => [p.lat, p.lon]));
  $("dst").textContent = fmtMeters(t.distance_m);
}

init();
