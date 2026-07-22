document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Map
  AppMap.init();
  
  // 2. Load Data (this initializes Symbology, Legend, Stats, Filters internally once data is ready)
  Layers.loadData();
  
  // 3. Initialize Independent Modules
  Labeling.init();
  Search.init();
  Export.init();
});
