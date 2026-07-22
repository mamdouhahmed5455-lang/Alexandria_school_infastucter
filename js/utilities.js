const Utils = {
  // Format numbers with commas
  formatNumber: (num) => {
    if(num === null || num === undefined) return 'N/A';
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  },

  // Get Jenks Natural Breaks using geostats
  getJenksBreaks: (dataArray, numClasses) => {
    if(dataArray.length === 0) return [];
    let serie = new geostats(dataArray);
    return serie.getClassJenks(numClasses);
  },

  // Color ramp for graduated symbols (Blues)
  getColorRamp: (index, total) => {
    const ramps = ['#eff3ff', '#bdd7e7', '#6baed6', '#3182bd', '#08519c'];
    return ramps[index] || ramps[ramps.length - 1];
  },

  // Unique colors for Categories
  getCategoryColor: (category) => {
    const colors = {
      'Government': '#3b82f6',
      'Private': '#ef4444',
      'International': '#f59e0b',
      'Language': '#10b981',
      'Other': '#8b5cf6'
    };
    return colors[category] || '#94a3b8';
  },

  // Score color rule (Rule-based)
  getScoreColor: (score) => {
    if(score > 90) return '#22c55e'; // Green (High Score Schools)
    if(score >= 83 && score <= 90) return '#eab308'; // Yellow (Mid Score Schools)
    return '#ef4444'; // Red (Low Score Schools < 83)
  }
};
