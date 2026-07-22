const Labeling = {
  showSingle: true,
  showRule: false,

  init: () => {
    document.getElementById('label-single').addEventListener('change', (e) => {
      Labeling.showSingle = e.target.checked;
      Layers.updateLayer();
    });
    
    document.getElementById('label-rule').addEventListener('change', (e) => {
      Labeling.showRule = e.target.checked;
      Layers.updateLayer();
    });
    
    // Update labels on zoom
    AppMap.map.on('zoomend', () => {
      Layers.updateLayer();
    });
  },

  bindLabel: (feature, layer) => {
    // Unbind any existing tooltip first
    if (layer.getTooltip()) {
      layer.unbindTooltip();
    }
    
    const zoom = AppMap.map.getZoom();
    const score = feature.properties.schools_joined_Overall_Score || 0;
    
    // Zoom rule: only show labels when zoomed in (prevents clutter)
    if (zoom < 14) return;
    
    let labelContent = '';
    let labelClass = 'custom-label';

    if (Labeling.showRule && score < 50) {
      // Rule-based label for maintenance
      labelContent = `
        <div class="text-center p-1">
          <i class="fa-solid fa-triangle-exclamation text-danger"></i><br>
          <span class="fw-bold text-danger" style="font-size:0.75rem;">Needs Maintenance</span><br>
          <span class="text-dark" style="font-size:0.7rem;">${feature.properties['name'] || ''}</span>
        </div>`;
      labelClass += ' rule-label bg-light border border-danger';
    } 
    else if (Labeling.showSingle) {
      // Single label: White text with a THICK dark buffer (halo) mimicking QGIS text buffer
      labelContent = `<span class="fw-bold" style="font-size:0.85rem; color:#f8fafc; text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000, 0 2px 0 #000, 0 -2px 0 #000, 2px 0 0 #000, -2px 0 0 #000, 0 0 8px rgba(0,0,0,0.8); letter-spacing: 0.5px;">${feature.properties['name'] || ''}</span>`;
      labelClass += ' single-label bg-transparent border-0 shadow-none hide-pointer';
    }
    
    if (labelContent) {
      layer.bindTooltip(labelContent, {
        permanent: true,
        direction: 'top',
        className: labelClass,
        offset: [0, -10]
      });
    }
  },
  
  updateLabel: (feature, layer) => {
    Labeling.bindLabel(feature, layer);
  }
};
