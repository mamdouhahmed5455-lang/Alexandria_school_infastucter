const Search = {
  searchTerm: '',
  
  init: () => {
    const searchBox = document.getElementById('global-search');
    if(!searchBox) return;

    searchBox.addEventListener('input', (e) => {
      Search.searchTerm = e.target.value.trim();
      Filters.apply();
      
      // Auto zoom to single result if one is found
      if(Layers.activeFeatures.length === 1) {
        const coords = Layers.activeFeatures[0].geometry.coordinates; // [lng, lat]
        AppMap.map.flyTo([coords[1], coords[0]], 16);
      }
    });
  }
};
