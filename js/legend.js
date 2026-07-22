const Legend = {
  update: () => {
    const container = document.getElementById('dynamic-legend');
    if(!container) return;
    
    let html = '';

    switch(Symbology.activeRenderer) {
      case 'single':
        html += `<div class="legend-type-title">Single Symbol</div>`;
        html += `<div class="legend-item"><div class="legend-swatch circle" style="background:#3b82f6; border:1px solid #fff;"></div> All Schools</div>`;
        break;

      case 'categorized':
        html += `<div class="legend-type-title">School Type</div>`;
        const types = ['Government', 'Private', 'International', 'Language', 'Other'];
        types.forEach(type => {
          html += `<div class="legend-item"><div class="legend-swatch circle" style="background:${Utils.getCategoryColor(type)}; border:1px solid #fff;"></div> ${type}</div>`;
        });
        break;

      case 'graduated':
        html += `<div class="legend-type-title">Number of Students (Jenks)</div>`;
        const breaks = Symbology.jenksBreaks;
        for(let i=1; i<breaks.length; i++) {
          const color = Utils.getColorRamp(i-1, 5);
          const range = `${Utils.formatNumber(Math.round(breaks[i-1]))} - ${Utils.formatNumber(Math.round(breaks[i]))}`;
          html += `<div class="legend-item"><div class="legend-swatch circle" style="background:${color}; border:1px solid #fff;"></div> ${range}</div>`;
        }
        break;

      case 'rule':
        html += `<div class="legend-type-title">Overall Score</div>`;
        html += `<div class="legend-item"><div class="legend-swatch circle" style="background:${Utils.getScoreColor(95)}; border:1px solid #fff;"></div> High Score Schools (> 90)</div>`;
        html += `<div class="legend-item"><div class="legend-swatch circle" style="background:${Utils.getScoreColor(85)}; border:1px solid #fff;"></div> Mid Score Schools (83 - 90)</div>`;
        html += `<div class="legend-item"><div class="legend-swatch circle" style="background:${Utils.getScoreColor(80)}; border:1px solid #fff;"></div> Low Score Schools (< 83)</div>`;
        
        html += `<div class="legend-type-title mt-3">Number of Students</div>`;
        html += `<div class="legend-item"><div class="legend-swatch circle" style="background:#6c757d; border:1px solid #fff; width:8px; height:8px;"></div> 167 - 357</div>`;
        html += `<div class="legend-item"><div class="legend-swatch circle" style="background:#6c757d; border:1px solid #fff; width:14px; height:14px;"></div> 357 - 747</div>`;
        html += `<div class="legend-item"><div class="legend-swatch circle" style="background:#6c757d; border:1px solid #fff; width:22px; height:22px;"></div> 747 - 1217</div>`;
        html += `<div class="legend-item"><div class="legend-swatch circle" style="background:#6c757d; border:1px solid #fff; width:30px; height:30px;"></div> 1217 - 1518</div>`;
        html += `<div class="legend-item"><div class="legend-swatch circle" style="background:#6c757d; border:1px solid #fff; width:40px; height:40px;"></div> 1518 - 1781</div>`;
        
        html += `<div class="legend-type-title mt-3">Highlights</div>`;
        html += `<div class="legend-item"><div class="legend-swatch circle" style="background:transparent; border:2px solid #ef4444;"></div> Needs Maintenance (Low Score)</div>`;
        break;
    }
    
    container.innerHTML = html;
  }
};
