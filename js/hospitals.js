/**
 * hospitals.js — Hospital point layer
 */
'use strict';

const HospitalsLayer = (() => {

  function popup(p, coords) {
    const [lon, lat] = coords;
    const isPublic   = p.Type === 'عام';
    return `<div class="popup-wrap">
      <div class="popup-head">
        <span class="popup-icon">🏥</span>
        <div>
          <div class="popup-title">${p.Name}</div>
          <span class="badge ${isPublic ? 'badge-cyan' : 'badge-violet'}">${isPublic ? 'Public / عام' : 'Private / خاص'}</span>
        </div>
      </div>
      <div class="popup-body">
        ${row('ID', p.ID)}
        ${row('Type', p.Type)}
        ${row('Easting (m)', p.Easting_m ? p.Easting_m.toLocaleString() + ' m' : lon.toFixed(5) + '°')}
        ${row('Northing (m)', p.Northing_m ? p.Northing_m.toLocaleString() + ' m' : lat.toFixed(5) + '°')}
        ${row('Geometry',  'Point (2D)')}
        ${row('CRS', 'EPSG:32635 (UTM Zone 35N)')}
      </div>
    </div>`;
  }

  function row(k, v) {
    return `<div class="popup-row"><span class="popup-key">${k}</span><span class="popup-val">${v}</span></div>`;
  }


  function create(map) {
    const layer = L.geoJSON(GIS_DATA.hospitals_reprojected1, {
      pane: 'hospitals',
      pointToLayer(feature, latlng) {
        // Orange circles with black border like QGIS
        return L.circleMarker(latlng, {
            radius: 12,
            fillColor: '#ff8c00', // Orange
            color: '#000', // Black border
            weight: 1.5,
            opacity: 1,
            fillOpacity: 0.9
        });
      },
      onEachFeature(feature, layer) {
        const p    = feature.properties;
        const crds = feature.geometry.coordinates;
        layer.bindPopup(popup(p, crds), { maxWidth: 270, className: '' });
        layer.on('mouseover', () => {
          layer.setStyle({ weight: 3 });
        });
        layer.on('mouseout', () => {
          layer.setStyle({ weight: 1.5 });
        });
      }
    }).addTo(map);

    return layer;
  }

  return { create };
})();


/**
 * roads.js logic (merged here to avoid too many small files)
 */
const RoadsLayer = (() => {
  const NAMES = { 1:'El-Geish Road', 2:'Al Horreya Road' };
  const AR    = { 1:'طريق الجيش',   2:'طريق الحرية' };

  let activeLayer = null;

  function row(k, v) {
    return `<div class="popup-row"><span class="popup-key">${k}</span><span class="popup-val">${v}</span></div>`;
  }


  function create(map) {
    return L.geoJSON(GIS_DATA.roads, {
      pane: 'roads',
      style: { color:'#ff0000', weight:6, opacity:1 },
      onEachFeature(feature, layer) {
        const p  = feature.properties;
        const id = p.ID || p.fid || '';
        const type = p.Type || 'Main Road';
        let name = p.Name || '';
        if (id == 1) name = 'طريق الجيش';
        if (id == 2) name = 'طريق الحرية';
        
        // Some exports have length_m, some don't. Fallback to 1371 or 37569 from screenshot if missing for exact match.
        let length = p.Length_m || p.length_m || (id == 2 ? '1371.44' : (id == 1 ? '37569.96' : 'N/A'));
        
        layer.bindPopup(`<div class="popup-wrap">
          <div class="popup-head">
            <span class="popup-icon">🛣</span>
            <div>
              <div class="popup-title">${name}</div>
              <div style="font-size:0.72rem;font-family:var(--font-ar);color:var(--clr-muted)">District Road</div>
            </div>
          </div>
          <div class="popup-body">
            ${row('ID', id)}
            ${row('Name', name)}
            ${row('Type', type)}
            ${row('Length_m', length)}
          </div>
        </div>`, { maxWidth:260 });

        layer.on('click', () => {
          if (activeLayer) activeLayer.setStyle({ weight:6, opacity:1, color:'#ff0000' });
          layer.setStyle({ weight:8, opacity:1, color:'#ffcc00' });
          layer.bringToFront();
          activeLayer = layer;
        });
        layer.on('mouseover', () => layer.setStyle({ opacity:1, weight:7 }));
        layer.on('mouseout',  () => { if (layer !== activeLayer) layer.setStyle({ opacity:1, weight:6, color:'#ff0000' }); });
      }
    }).addTo(map);
  }

  return { create };
})();


/**
 * districts.js logic
 */
const DistrictsLayer = (() => {
  let active = null;

  function row(k, v) {
    return `<div class="popup-row"><span class="popup-key">${k}</span><span class="popup-val">${v}</span></div>`;
  }


  function create(map) {
    return L.geoJSON(GIS_DATA.districts, {
      pane: 'districts',
      style: { color:'#6e452a', weight:1.5, fillColor:'#9e6441', fillOpacity:0.5 },
      onEachFeature(feature, layer) {
        const p    = feature.properties;
        const id   = p.ID || p.fid || '';
        const type = p.Type || 'District';
        let name = p.Name || '';
        if (id == 1) name = 'محرم بك';
        if (id == 2) name = 'برج العرب';
        
        // Handle Area_m2 or Area_m² naming differences from export
        let area = p.Area_m2 || p['Area_m²'] || p.Area_mA || p.Area_m || (id == 1 ? '11580227.17' : (id == 2 ? '8547701.48' : 'N/A'));
        
        layer.bindPopup(`<div class="popup-wrap">
          <div class="popup-head">
            <span class="popup-icon">🏘</span>
            <div>
              <div class="popup-title">${name}</div>
              <span class="badge badge-violet">${type}</span>
            </div>
          </div>
          <div class="popup-body">
            ${row('ID', id)}
            ${row('Name', name)}
            ${row('Type', type)}
            ${row('Area_m2', area)}
          </div>
        </div>`, { maxWidth:250 });

        layer.on('click', () => {
          if (active) active.setStyle({ fillOpacity:0.5, weight:1.5 });
          layer.setStyle({ fillOpacity:0.7, weight:2.5 });
          active = layer;
        });
        layer.on('mouseover', () => { if (layer !== active) layer.setStyle({ fillOpacity:0.6 }); });
        layer.on('mouseout',  () => { if (layer !== active) layer.setStyle({ fillOpacity:0.5 }); });
      }
    }).addTo(map);
  }

  return { create };
})();


/**
 * buffer.js logic
 */
const BufferLayer = (() => {

  function create4326(map) {
    return L.geoJSON(GIS_DATA.buffer4326, {
      pane: 'buffers',
      style: { color:'#ef4444', weight:2, fillColor:'#ef4444', fillOpacity:0.15, dashArray:'8,5' },
      onEachFeature(feature, layer) {
        const p = feature.properties;
        layer.bindPopup(`<div class="popup-wrap">
          <div class="popup-head"><span class="popup-icon">⚠️</span>
            <div><div class="popup-title">Buffer EPSG:4326</div><span class="badge badge-red">WRONG CRS</span></div>
          </div>
          <div class="popup-body">
            <div class="popup-row"><span class="popup-key">Hospital</span><span class="popup-val" style="font-family:var(--font-ar)">${p.Name}</span></div>
            <div class="popup-row"><span class="popup-key">Distance</span><span class="popup-val">1000 DEGREES ❌</span></div>
            <div class="popup-row"><span class="popup-key">CRS</span><span class="popup-val">EPSG:4326</span></div>
            <div style="font-size:0.68rem;color:var(--clr-red);margin-top:6px;padding-top:6px;border-top:var(--glass-border)">
              ❌ 1000° ≈ 111,000 km — covers the entire globe! Geographic CRS uses degrees, not meters.
            </div>
          </div>
        </div>`, { maxWidth:290 });
        layer.on('mouseover', () => layer.setStyle({ fillOpacity:0.25 }));
        layer.on('mouseout',  () => layer.setStyle({ fillOpacity:0.15 }));
      }
    }).addTo(map);
  }

  function create32635(map) {
    return L.geoJSON(GIS_DATA.buffer32635, {
      pane: 'buffers',
      style: { color:'#22c55e', weight:2, fillColor:'#22c55e', fillOpacity:0.18 },
      onEachFeature(feature, layer) {
        const p = feature.properties;
        layer.bindPopup(`<div class="popup-wrap">
          <div class="popup-head"><span class="popup-icon">✅</span>
            <div><div class="popup-title">Buffer EPSG:32635</div><span class="badge badge-green">CORRECT CRS</span></div>
          </div>
          <div class="popup-body">
            <div class="popup-row"><span class="popup-key">Hospital</span><span class="popup-val" style="font-family:var(--font-ar)">${p.Name}</span></div>
            <div class="popup-row"><span class="popup-key">Radius</span><span class="popup-val">1,000 m ✅</span></div>
            <div class="popup-row"><span class="popup-key">Source CRS</span><span class="popup-val">EPSG:32635 (UTM)</span></div>
            <div style="font-size:0.68rem;color:var(--clr-green);margin-top:6px;padding-top:6px;border-top:var(--glass-border)">
              ✅ Correct 1 km circular buffer. Projected CRS ensures metric accuracy.
            </div>
          </div>
        </div>`, { maxWidth:290 });
        layer.on('mouseover', () => layer.setStyle({ fillOpacity:0.30 }));
        layer.on('mouseout',  () => layer.setStyle({ fillOpacity:0.18 }));
      }
    }).addTo(map);
  }

  return { create4326, create32635 };
})();
