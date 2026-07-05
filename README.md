# Alexandria GIS Dashboard
### Small Geospatial Database — Building & Preparing for Spatial Analysis

> **University Assignment · Geomatics & Surveying · July 2026**

---

## 📋 Project Overview

A professional enterprise-grade GIS Web Dashboard built for the Alexandria Governorate study area. Data sourced from the `Alexandria_GEOINT.gpkg` GeoPackage and exported to GeoJSON for web visualization.

---

## 🗂️ Project Structure

```
GIS_Dashboard/
├── index.html                      ← Main entry point
├── css/
│   ├── style.css                   ← Design system & tokens
│   ├── dashboard.css               ← Layout & panel styles
│   └── animation.css               ← Cinematic intro & animations
├── js/
│   ├── animation.js                ← Intro: Earth zoom sequence
│   ├── hospitals.js                ← Hospital point layer
│   ├── roads.js                    ← Road line layer
│   ├── districts.js                ← District polygon layer
│   ├── buffer.js                   ← Buffer comparison layers
│   ├── ui.js                       ← UI utilities & interactions
│   └── main.js                     ← App entry & orchestration
├── data/
│   ├── hospitals.geojson           ← 3 hospital points (EPSG:4326)
│   ├── roads.geojson               ← 2 main roads (reprojected from UTM)
│   ├── districts.geojson           ← 2 district polygons (EPSG:4326)
│   ├── hospitals_buffer_4326.geojson  ← Wrong buffer (degree units)
│   └── hospitals_buffer_32635.geojson ← Correct 1km buffer (meter units)
├── assets/
│   └── icons/
└── README.md
```

---

## 🗺️ Layers & Data

| Layer | Type | CRS | Source | Features |
|-------|------|-----|--------|---------|
| Hospitals | Point | EPSG:4326 | GeoPackage | 3 |
| Roads | MultiLineString | EPSG:4326 (reprojected from 32635) | GeoPackage | 2 |
| Districts | Polygon | EPSG:4326 | GeoPackage | 2 |
| Buffer 4326 | Polygon | EPSG:4326 | GeoPackage | 3 |
| Buffer 32635 | Polygon | EPSG:4326 (reprojected from 32635) | GeoPackage | 3 |

---

## 🏥 Hospitals

| ID | Name (Arabic) | Type |
|----|---------------|------|
| 1  | مستشفي برج العرب | Public (عام) |
| 2  | مستشفي جمال عبدالناصر | Public (عام) |
| 3  | مستشفي مبرة العصافرة | Private (خاص) |

---

## 🛣️ Roads

| ID | Name (English) | Name (Arabic) |
|----|---------------|---------------|
| 1  | El-Geish Road  | طريق الجيش |
| 2  | Al Horreya Road | طريق الحرية |

---

## ⭕ Buffer Analysis — CRS Comparison

| CRS | Distance | Units | Result | Suitable |
|-----|----------|-------|--------|----------|
| EPSG:4326 | 1000 | **Degrees** ❌ | Massively distorted | No |
| EPSG:32635 | 1000 | **Meters** ✅ | Correct 1km circle | Yes |

> **Key Lesson:** Always use a projected CRS (like UTM) for buffer/distance operations. Geographic CRS (EPSG:4326) uses degrees, so `1000 degrees` is astronomically wrong.

---

## 🚀 How to Run

### Option 1 — Python Simple Server (Recommended)
```bash
cd GIS_Dashboard
python -m http.server 8080
# Open: http://localhost:8080
```

### Option 2 — Node.js
```bash
npx serve .
```

### Option 3 — VS Code Live Server
Right-click `index.html` → **Open with Live Server**

> ⚠️ **Do NOT open index.html directly** as a file (file://) — browsers block local fetch() requests for GeoJSON files.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|-----------|---------|
| HTML5 | Structure & Semantic Markup |
| CSS3 (Vanilla) | Design System, Glassmorphism, Animations |
| JavaScript (ES6+) | Application Logic (Modular IIFE pattern) |
| Leaflet 1.9.4 | Interactive Web Mapping |
| GeoJSON | Spatial Data Format |
| GeoPackage | Source Database Format |
| Canvas API | Cinematic Intro Animation |

---

## ✨ Features

- 🎬 **Cinematic Intro** — Earth zoom animation: Planet → Africa → Egypt → Alexandria
- 🗺️ **Interactive Map** — Leaflet with OSM & Satellite basemaps
- 🏥 **Hospital Popups** — Full attribute display with highlight animation
- 🛣️ **Road Highlighting** — Click to highlight with style change
- 🏘️ **District Polygons** — Hover & click interactions
- ⭕ **Buffer Comparison** — Visual CRS education with comparison table
- 📊 **Attribute Tables** — Sortable, searchable, filterable for all layers
- 📂 **Layer Control** — Professional toggle switches
- 📍 **Coordinate Display** — Live mouse coordinate tracking
- 📏 **Measure Tool** — Click-to-measure distance on map
- ⛶ **Fullscreen** — Browser fullscreen mode
- 🧭 **North Arrow & Scale Bar** — GIS standard tools
- 📈 **Animated Statistics** — Counter animations on load

---

*Built with ❤️ for the Alexandria Geomatics & Surveying Program*
