const Filters = {
  init: () => {
    const container = document.getElementById('filter-container');
    if(!container) return;

    // Get unique values for dropdowns
    const getUnique = (field) => {
      const vals = Layers.schoolsGeoJSON.features.map(f => f.properties[field]).filter(v => v);
      return [...new Set(vals)].sort();
    };

    const types = getUnique('schools_joined_School_Type');
    const districts = getUnique('District');
    const statuses = getUnique('schools_joined_School_Status');

    // Build Filter UI
    let html = `
      <div class="mb-3">
        <label class="form-label text-muted small mb-1">School Type</label>
        <select class="form-select form-select-sm bg-dark text-light border-secondary" id="filter-type">
          <option value="">All Types</option>
          ${types.map(t => `<option value="${t}">${t}</option>`).join('')}
        </select>
      </div>
      <div class="mb-3">
        <label class="form-label text-muted small mb-1">District</label>
        <select class="form-select form-select-sm bg-dark text-light border-secondary" id="filter-district">
          <option value="">All Districts</option>
          ${districts.map(t => `<option value="${t}">${t}</option>`).join('')}
        </select>
      </div>
      <div class="mb-3">
        <label class="form-label text-muted small mb-1">School Status</label>
        <select class="form-select form-select-sm bg-dark text-light border-secondary" id="filter-status">
          <option value="">All Statuses</option>
          ${statuses.map(t => `<option value="${t}">${t}</option>`).join('')}
        </select>
      </div>
      <div class="mb-3">
        <label class="form-label text-muted small mb-1">Min Score</label>
        <input type="range" class="form-range" id="filter-score" min="0" max="100" value="0">
        <div class="text-end text-light small"><span id="filter-score-val">0</span>+</div>
      </div>
      <button class="btn btn-outline-danger btn-sm w-100" id="btn-reset-filters">Reset Filters</button>
    `;

    container.innerHTML = html;

    // Event Listeners
    document.getElementById('filter-score').addEventListener('input', (e) => {
      document.getElementById('filter-score-val').textContent = e.target.value;
    });

    const applyFilters = () => Filters.apply();
    
    document.getElementById('filter-type').addEventListener('change', applyFilters);
    document.getElementById('filter-district').addEventListener('change', applyFilters);
    document.getElementById('filter-status').addEventListener('change', applyFilters);
    document.getElementById('filter-score').addEventListener('change', applyFilters);
    
    document.getElementById('btn-reset-filters').addEventListener('click', () => {
      document.getElementById('filter-type').value = '';
      document.getElementById('filter-district').value = '';
      document.getElementById('filter-status').value = '';
      document.getElementById('filter-score').value = 0;
      document.getElementById('filter-score-val').textContent = '0';
      
      // Reset search as well
      const searchBox = document.getElementById('global-search');
      if(searchBox) searchBox.value = '';
      Search.searchTerm = '';
      
      Filters.apply();
    });
  },

  apply: () => {
    const type = document.getElementById('filter-type').value;
    const district = document.getElementById('filter-district').value;
    const status = document.getElementById('filter-status').value;
    const score = parseInt(document.getElementById('filter-score').value);
    
    // Combine with Search term
    const term = (Search.searchTerm || '').toLowerCase();

    Layers.activeFeatures = Layers.schoolsGeoJSON.features.filter(f => {
      const p = f.properties;
      
      // Selectors
      if (type && p['schools_joined_School_Type'] !== type) return false;
      if (district && p['District'] !== district) return false;
      if (status && p['schools_joined_School_Status'] !== status) return false;
      if (score > 0 && (p['schools_joined_Overall_Score'] || 0) < score) return false;
      
      // Search
      if (term) {
        const name = (p['name'] || '').toLowerCase();
        const en = (p['name:en'] || '').toLowerCase();
        const dist = (p['District'] || '').toLowerCase();
        const id = (p['school_ID'] || '').toString().toLowerCase();
        if(!name.includes(term) && !en.includes(term) && !dist.includes(term) && !id.includes(term)) {
          return false;
        }
      }

      return true;
    });

    // Update map layer
    Layers.schoolsLayer.clearLayers();
    Layers.schoolsLayer.addData(Layers.activeFeatures);
    
    // Update Stats
    Statistics.update();
  }
};
