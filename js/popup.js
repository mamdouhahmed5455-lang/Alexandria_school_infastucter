const Popup = {
  createPopupContent: (feature) => {
    const p = feature.properties;
    
    // Group properties
    const generalInfo = `
      <tr><th>Name (En)</th><td>${p['name:en'] || p['name'] || 'N/A'}</td></tr>
      <tr><th>Name (Ar)</th><td>${p['name:ar'] || 'N/A'}</td></tr>
      <tr><th>District</th><td>${p['District'] || 'N/A'}</td></tr>
    `;
    
    const schoolInfo = `
      <tr><th>Type</th><td>${p['schools_joined_School_Type'] || 'N/A'}</td></tr>
      <tr><th>Level</th><td>${p['schools_joined_School_Level'] || 'N/A'}</td></tr>
      <tr><th>Status</th><td>${p['schools_joined_School_Status'] || 'N/A'}</td></tr>
      <tr><th>Operator</th><td>${p['operator'] || 'N/A'}</td></tr>
    `;
    
    const statsInfo = `
      <tr><th>Students</th><td>${Utils.formatNumber(p['schools_joined_Students'])}</td></tr>
      <tr><th>Teachers</th><td>${Utils.formatNumber(p['schools_joined_Teachers'])}</td></tr>
      <tr><th>S/T Ratio</th><td>${p['Student_teacher_Ratio'] ? parseFloat(p['Student_teacher_Ratio']).toFixed(1) : 'N/A'}</td></tr>
    `;
    
    const inspectionInfo = `
      <tr><th>Overall Score</th><td><span class="badge ${p['schools_joined_Overall_Score'] < 50 ? 'bg-danger' : (p['schools_joined_Overall_Score'] < 75 ? 'bg-warning text-dark' : 'bg-success')}">${p['schools_joined_Overall_Score'] || 'N/A'}</span></td></tr>
      <tr><th>Inspection Date</th><td>${p['schools_joined_Inspection_Date'] || 'N/A'}</td></tr>
      <tr><th>Visits</th><td>${p['schools_joined_Inspection_Visits'] || 'N/A'}</td></tr>
    `;

    return `
      <div class="popup-header">
        <h3 class="popup-title">${p['name:en'] || p['name'] || 'Unknown School'}</h3>
        <p class="popup-subtitle"><i class="fa-solid fa-map-pin"></i> ${p['District'] || 'Alexandria'} | ID: ${p['school_ID'] || 'N/A'}</p>
      </div>
      <div class="popup-body">
        
        <h6 class="text-primary mt-2 mb-1"><i class="fa-solid fa-info-circle"></i> General Information</h6>
        <table class="popup-table">${generalInfo}</table>
        
        <h6 class="text-primary mt-3 mb-1"><i class="fa-solid fa-school"></i> School Information</h6>
        <table class="popup-table">${schoolInfo}</table>
        
        <h6 class="text-primary mt-3 mb-1"><i class="fa-solid fa-users"></i> Capacity</h6>
        <table class="popup-table">${statsInfo}</table>
        
        <h6 class="text-primary mt-3 mb-1"><i class="fa-solid fa-clipboard-check"></i> Inspection & Score</h6>
        <table class="popup-table">${inspectionInfo}</table>
        
      </div>
    `;
  }
};
