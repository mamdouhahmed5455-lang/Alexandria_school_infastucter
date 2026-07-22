const Layers = {
  schoolsGeoJSON: null,
  schoolsLayer: null,
  activeFeatures: [], // To keep track of filtered features

  loadData: () => {
    try {
      const data = schoolsDataInline; // Loaded from data_inline.js
      Layers.schoolsGeoJSON = data;
      Layers.activeFeatures = data.features;
      
      // Initialize the Leaflet GeoJSON layer
      Layers.schoolsLayer = L.geoJSON(data, {
        pane: 'schools',
        pointToLayer: (feature, latlng) => {
          return L.circleMarker(latlng, Symbology.getStyle(feature));
        },
        onEachFeature: (feature, layer) => {
          layer.bindPopup(() => Popup.createPopupContent(feature), {
            className: 'custom-popup'
          });
          
          // Labels setup
          Labeling.bindLabel(feature, layer);
        }
      }).addTo(AppMap.map);

      // Fit map to data
      AppMap.map.fitBounds(Layers.schoolsLayer.getBounds(), { padding: [50, 50] });

      // Init related modules after data load
      Symbology.init();
      Legend.update();
      Statistics.update();
      Filters.init();
      
    } catch (error) {
      console.error("Error loading schools data:", error);
      alert("Failed to load schools data. Make sure you are running via a local web server (e.g., VSCode Live Server).");
    }
  },

  updateLayer: () => {
    // Redraw the layer with new styles
    Layers.schoolsLayer.eachLayer(layer => {
      // Re-apply style
      if(layer.setStyle) {
        layer.setStyle(Symbology.getStyle(layer.feature));
      }
      if(layer.setRadius) {
        layer.setRadius(Symbology.getStyle(layer.feature).radius);
      }
      
      // Update Labels
      Labeling.updateLabel(layer.feature, layer);
    });
  }
};
