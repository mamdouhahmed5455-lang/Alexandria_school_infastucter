/**
 * main.js — Application Orchestrator
 * Initializes map, wires all modules, handles events
 */
'use strict';

// Study area bounds covering all 3 hospitals
const STUDY_BOUNDS = L.latLngBounds([30.84, 29.45], [31.33, 30.10]);

let map, basemapOSM, basemapSat;
let swipeControl = null;
let swipeActive  = false;
let measuring    = false;
let measurePts   = [];
let measureLine  = null;
let measurePopup = null;

// ── Initialize Leaflet map ───────────────────────────────
function initMap() {
  map = L.map('map', {
    center: STUDY_BOUNDS.getCenter(),
    zoom: 11,
    zoomControl: false,
    attributionControl: true
  });

  map.attributionControl.setPrefix('');

  // Map panes (z-order)
  map.createPane('districts'); map.getPane('districts').style.zIndex = 350;
  map.createPane('roads');     map.getPane('roads').style.zIndex     = 400;
  map.createPane('buffers');   map.getPane('buffers').style.zIndex   = 420;
  map.createPane('hospitals'); map.getPane('hospitals').style.zIndex  = 500;

  // Basemaps
  basemapOSM = L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    { attribution: '© OpenStreetMap contributors', maxZoom: 19 }
  ).addTo(map);

  basemapSat = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    { attribution: '© Esri — Maxar, GeoEye', maxZoom: 19 }
  );

  return map;
}

// ── Scale bar ────────────────────────────────────────────
function updateScale() {
  const el  = document.getElementById('scale-val');
  if (!el) return;
  const zoom = map.getZoom();
  const lat  = map.getCenter().lat;
  const mPx  = (156543.03392 * Math.cos(lat * Math.PI / 180)) / Math.pow(2, zoom);
  const m    = Math.round(mPx * 100);
  el.textContent = m >= 1000 ? `~${(m/1000).toFixed(1)} km / 100px` : `~${m} m / 100px`;
}

// ── Toolbar ──────────────────────────────────────────────
function initToolbar() {
  document.getElementById('tool-home').onclick = () => map.flyToBounds(STUDY_BOUNDS, { padding:[40,40], duration:1.5 });
  document.getElementById('tool-zoomin').onclick  = () => map.zoomIn();
  document.getElementById('tool-zoomout').onclick = () => map.zoomOut();
  document.getElementById('tool-fullscreen').onclick = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  };
  document.getElementById('tool-print').onclick = () => window.print();

  const measureBtn = document.getElementById('tool-measure');
  measureBtn.onclick = () => {
    measuring = !measuring;
    measureBtn.classList.toggle('active', measuring);
    map.getContainer().style.cursor = measuring ? 'crosshair' : '';
    if (!measuring) {
      measurePts = [];
      if (measureLine)  { map.removeLayer(measureLine);  measureLine  = null; }
      if (measurePopup) { map.removeLayer(measurePopup); measurePopup = null; }
    }
  };

  map.on('click', e => {
    if (!measuring) return;
    measurePts.push(e.latlng);
    if (measureLine) map.removeLayer(measureLine);
    if (measurePts.length >= 2) {
      measureLine = L.polyline(measurePts, { color:'#f59e0b', weight:2, dashArray:'5,4' }).addTo(map);
      let d = 0;
      for (let i = 1; i < measurePts.length; i++) d += measurePts[i-1].distanceTo(measurePts[i]);
      if (measurePopup) map.removeLayer(measurePopup);
      measurePopup = L.popup({ className:'' })
        .setLatLng(e.latlng)
        .setContent(`<div style="padding:6px 10px;font-family:var(--font-mono);font-size:0.75rem;color:var(--clr-text)">📏 <strong style="color:var(--clr-amber)">${d>=1000?(d/1000).toFixed(3)+' km':d.toFixed(1)+' m'}</strong></div>`)
        .openOn(map);
    }
  });
}

// ── Nav buttons ──────────────────────────────────────────
function initNav(layers) {
  document.querySelectorAll('.topbar-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.topbar-nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const s = btn.dataset.section;
      try {
        if (s === 'hospitals' && layers.hospitals.getBounds().isValid())
          map.flyToBounds(layers.hospitals.getBounds(), { padding:[80,80], maxZoom:14, duration:1.4 });
        else if (s === 'roads' && layers.roads.getBounds().isValid())
          map.flyToBounds(layers.roads.getBounds(), { padding:[60,60], maxZoom:13, duration:1.4 });
        else if (s === 'districts' && layers.districts.getBounds().isValid())
          map.flyToBounds(layers.districts.getBounds(), { padding:[60,60], maxZoom:12, duration:1.4 });
        else if (s === 'buffers' && layers.buf32635.getBounds().isValid())
          map.flyToBounds(layers.buf32635.getBounds(), { padding:[60,60], maxZoom:13, duration:1.4 });
      } catch(e) {}
    });
  });
}

// ── Layer toggles ─────────────────────────────────────────
function initLayerToggles(layers) {
  const toggle = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', () => fn(el.checked));
  };
  toggle('lyr-hospitals', v => v ? layers.hospitals.addTo(map)    : map.removeLayer(layers.hospitals));
  toggle('lyr-roads',     v => v ? layers.roads.addTo(map)        : map.removeLayer(layers.roads));
  toggle('lyr-districts', v => v ? layers.districts.addTo(map)    : map.removeLayer(layers.districts));
  toggle('lyr-buf4326',   v => v ? layers.buf4326.addTo(map)      : map.removeLayer(layers.buf4326));
  toggle('lyr-buf32635',  v => v ? layers.buf32635.addTo(map)     : map.removeLayer(layers.buf32635));

  document.getElementById('bm-osm')?.addEventListener('change', () => {
    if (!map.hasLayer(basemapOSM)) basemapOSM.addTo(map);
    map.removeLayer(basemapSat);
  });
  document.getElementById('bm-sat')?.addEventListener('change', () => {
    if (!map.hasLayer(basemapSat)) basemapSat.addTo(map);
    map.removeLayer(basemapOSM);
  });
}

// ── Swipe slider ──────────────────────────────────────────
function initSwipe(layers) {
  const lblL = document.getElementById('lbl-left');
  const lblR = document.getElementById('lbl-right');

  function updateRightLabel() {
    const div = document.querySelector('.leaflet-sbs-divider');
    if (div) lblR.style.left = (div.getBoundingClientRect().left + 20) + 'px';
  }

  document.getElementById('btn-swipe').addEventListener('click', () => {
    swipeActive = !swipeActive;
    if (swipeActive) {
      swipeControl = L.control.sideBySide(layers.buf4326, layers.buf32635).addTo(map);
      lblL.style.display = 'block';
      lblR.style.display = 'block';
      // Ensure buf layers are on map
      if (!map.hasLayer(layers.buf4326))  layers.buf4326.addTo(map);
      if (!map.hasLayer(layers.buf32635)) layers.buf32635.addTo(map);
      map.on('mousemove mousedown', updateRightLabel);
      setTimeout(updateRightLabel, 500);
    } else {
      if (swipeControl) { swipeControl.remove(); swipeControl = null; }
      lblL.style.display = lblR.style.display = 'none';
      map.off('mousemove mousedown', updateRightLabel);
    }
  });
}

// ── Clock ─────────────────────────────────────────────────
function startClock() {
  const el = document.getElementById('topbar-clock');
  setInterval(() => {
    const d = new Date();
    el.textContent = [d.getHours(), d.getMinutes(), d.getSeconds()]
      .map(n => String(n).padStart(2,'0')).join(':');
  }, 1000);
}

// ── Coordinate display ────────────────────────────────────
function initCoords() {
  const el = document.getElementById('topbar-coords');
  map.on('mousemove', e => {
    el.textContent = `📍 Lat: ${e.latlng.lat.toFixed(5)}  Lon: ${e.latlng.lng.toFixed(5)}`;
  });
  map.on('mouseout', () => { el.textContent = '📍 Move cursor over map…'; });
}

// ── Sidebar collapsibles ──────────────────────────────────
function initCollapsibles() {
  document.querySelectorAll('.s-block-header').forEach(h => {
    h.addEventListener('click', () => {
      const body = document.getElementById(h.dataset.target);
      if (body) body.classList.toggle('collapsed');
    });
  });
}

// ── Bootstrap (runs after intro completes) ────────────────
async function bootstrap() {
  initMap();
  startClock();
  initCollapsibles();
  initToolbar();
  initCoords();

  // Load layers (all from inline data — no fetch needed)
  const layers = {
    hospitals: HospitalsLayer.create(map),
    roads:     RoadsLayer.create(map),
    districts: DistrictsLayer.create(map),
    buf4326:   BufferLayer.create4326(map),
    buf32635:  BufferLayer.create32635(map)
  };

  // Stats counters
  GISui.animateCounter('stat-hospitals', 3);
  GISui.animateCounter('stat-roads',     2);
  GISui.animateCounter('stat-districts', 2);
  GISui.animateCounter('stat-buffers',   6);

  // Wire modules
  initNav(layers);
  initLayerToggles(layers);
  initSwipe(layers);

  // Scale bar
  map.on('zoomend moveend', updateScale);
  updateScale();

  // Fly to study area
  setTimeout(() => map.flyToBounds(STUDY_BOUNDS, { padding:[40,40], duration:2 }), 300);
}

// Entry point
document.addEventListener('gis:ready', bootstrap);
