const AppMap = {
  map: null,
  osmLayer: null,
  satLayer: null,

  init: () => {
    // Initialize Leaflet Map
    AppMap.map = L.map('map', {
      center: [31.2, 29.9], // Alexandria coordinates
      zoom: 11,
      zoomControl: false, // We'll use custom tools
      attributionControl: true
    });

    // Add Map Panes for z-index management
    AppMap.map.createPane('schools');
    AppMap.map.getPane('schools').style.zIndex = 500;

    // Add Basemap
    AppMap.osmLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 20
    }).addTo(AppMap.map);

    AppMap.setupControls();
  },

  setupControls: () => {
    // Coordinate display
    AppMap.map.on('mousemove', (e) => {
      document.getElementById('coords-display').innerHTML = 
        `<i class="fa-solid fa-location-crosshairs"></i> ${e.latlng.lat.toFixed(5)}, ${e.latlng.lng.toFixed(5)}`;
    });

    // Map Tools
    document.getElementById('tool-home').addEventListener('click', () => {
      if(Layers.schoolsLayer) {
        AppMap.map.flyToBounds(Layers.schoolsLayer.getBounds(), { padding: [50, 50] });
      }
    });

    document.getElementById('tool-zoomin')?.addEventListener('click', () => AppMap.map.zoomIn());
    document.getElementById('tool-zoomout')?.addEventListener('click', () => AppMap.map.zoomOut());
    
    document.getElementById('tool-fullscreen').addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
      } else {
        if (document.exitFullscreen) document.exitFullscreen();
      }
    });
  }
};
