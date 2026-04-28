# EuroTrack — Europe-bounded GPS tracker

Two parallel implementations of the same GPS tracker:

| Stack  | Backend                | Port |
| ------ | ---------------------- | ---- |
| Python | Flask + `requests`     | 8000 |
| C++17  | cpp-httplib + nlohmann | 8001 |

Both serve a Leaflet-based UI restricted to a European bounding box
(lat 34.5°–71.5°, lon −25°–45°). The browser supplies the device's GPS fix via
the W3C Geolocation API (the most accurate source on a phone or laptop with a
GNSS chip); if the user denies the prompt, the server falls back to IP
geolocation via `ip-api.com`.

Both backends apply the same accuracy-weighted exponential filter to smooth
positions and reject any fix that lands outside Europe.

## Running the Python version

```sh
cd python
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python main.py     # → http://127.0.0.1:8000
```

## Running the C++ version

Requires CMake ≥ 3.16 and a C++17 compiler. Dependencies are fetched
automatically (cpp-httplib, nlohmann/json).

```sh
cd cpp
cmake -S . -B build
cmake --build build -j
./build/eurotrack   # → http://127.0.0.1:8001
```

## HTTP API

| Method | Path            | Purpose                                              |
| ------ | --------------- | ---------------------------------------------------- |
| GET    | `/`             | UI                                                   |
| GET    | `/api/bounds`   | Europe bounding box (used by the map)                |
| POST   | `/api/fix`      | Submit a `{lat, lon, accuracy, speed?, heading?}` fix |
| GET    | `/api/fallback` | IP-based fix when the browser refuses                |
| GET    | `/api/track`    | Full polyline + distance                             |
| POST   | `/api/clear`    | Reset the track                                      |

## Notes on precision

- Browser geolocation uses GNSS when available (typically 5–20 m). Wi-Fi/cell
  triangulation is used otherwise (50–500 m).
- IP geolocation is coarse (~25 km, city-level) and is intentionally only used
  as a fallback. The advertised `accuracy_m` reflects this.
- The exponential filter weight α = clamp(30 / accuracy, 0.15, 0.85) — tighter
  fixes contribute more, jittery fixes contribute less.
- Distances use the haversine formula on the WGS-84 mean radius (6 371 008.8 m).

## Why the European restriction?

The product brief calls for precision *only* across Europe. Server-side bounds
checks reject any fix outside the box (HTTP 422 on `/api/fix`) and the map's
`maxBounds` keeps the UI panned within the continent.
