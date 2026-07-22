const Charts = {
  chartInstance: null,

  updateTypeChart: (data) => {
    const ctx = document.getElementById('statsChart');
    if(!ctx) return;

    const labels = Object.keys(data);
    const values = Object.values(data);
    const colors = labels.map(l => Utils.getCategoryColor(l));

    if (Charts.chartInstance) {
      Charts.chartInstance.data.labels = labels;
      Charts.chartInstance.data.datasets[0].data = values;
      Charts.chartInstance.update();
    } else {
      Charts.chartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: labels,
          datasets: [{
            data: values,
            backgroundColor: colors,
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'right',
              labels: { color: '#e2e8f0', font: { size: 10 } }
            }
          }
        }
      });
    }
  }
};
