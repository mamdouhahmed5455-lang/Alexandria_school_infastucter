const Statistics = {
  update: () => {
    const container = document.getElementById('stats-cards-container');
    if(!container) return;
    
    const features = Layers.activeFeatures;
    const count = features.length;
    
    // Aggregations
    let totalStudents = 0;
    let maxStudents = 0;
    let minStudents = Infinity;
    let totalScore = 0;
    let scoreCount = 0;

    let typesCount = {
      'Government': 0,
      'Private': 0,
      'International': 0,
      'Language': 0
    };

    features.forEach(f => {
      const p = f.properties;
      
      const st = p['schools_joined_Students'] || 0;
      totalStudents += st;
      if(st > maxStudents) maxStudents = st;
      if(st < minStudents) minStudents = st;

      const sc = p['schools_joined_Overall_Score'];
      if(sc != null) {
        totalScore += sc;
        scoreCount++;
      }

      const t = p['schools_joined_School_Type'];
      if(typesCount[t] !== undefined) typesCount[t]++;
    });

    if(minStudents === Infinity) minStudents = 0;
    const avgStudents = count > 0 ? Math.round(totalStudents / count) : 0;
    const avgScore = scoreCount > 0 ? (totalScore / scoreCount).toFixed(1) : 0;

    // Build Cards
    const buildCard = (val, label, col = "col-6") => `
      <div class="${col}">
        <div class="stat-card">
          <div class="stat-num">${Utils.formatNumber(val)}</div>
          <div class="stat-label">${label}</div>
        </div>
      </div>
    `;

    container.innerHTML = `
      ${buildCard(count, 'Total Schools')}
      ${buildCard(avgScore, 'Avg Score')}
      ${buildCard(totalStudents, 'Total Students', 'col-12')}
      ${buildCard(maxStudents, 'Max Capacity')}
      ${buildCard(avgStudents, 'Avg Capacity')}
    `;

    // Update Chart
    Charts.updateTypeChart(typesCount);
  }
};
