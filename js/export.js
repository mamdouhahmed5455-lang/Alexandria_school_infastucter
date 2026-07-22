const Export = {
  init: () => {
    document.getElementById('export-png').addEventListener('click', (e) => {
      e.preventDefault();
      Export.exportMapAsPNG();
    });
    
    document.getElementById('export-pdf').addEventListener('click', (e) => {
      e.preventDefault();
      Export.exportMapAsPDF();
    });

    document.getElementById('export-csv').addEventListener('click', (e) => {
      e.preventDefault();
      Export.exportCSV();
    });

    document.getElementById('export-geojson').addEventListener('click', (e) => {
      e.preventDefault();
      Export.exportGeoJSON();
    });
  },

  exportMapAsPNG: () => {
    const mapElement = document.getElementById('map');
    html2canvas(mapElement, { useCORS: true }).then(canvas => {
      const link = document.createElement('a');
      link.download = 'Alexandria_Schools_Map.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  },

  exportMapAsPDF: () => {
    const mapElement = document.getElementById('map');
    html2canvas(mapElement, { useCORS: true }).then(canvas => {
      const imgData = canvas.toDataURL('image/png');
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({
        orientation: 'landscape',
      });
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('Alexandria_Schools_Map.pdf');
    });
  },

  exportCSV: () => {
    const features = Layers.activeFeatures;
    if(features.length === 0) return;
    
    const props = Object.keys(features[0].properties);
    const csvRows = [];
    csvRows.push(props.join(',')); // Header
    
    features.forEach(f => {
      const values = props.map(p => {
        let val = f.properties[p] === null ? '' : f.properties[p];
        // Escape quotes
        val = val.toString().replace(/"/g, '""');
        return `"${val}"`;
      });
      csvRows.push(values.join(','));
    });
    
    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'filtered_schools.csv';
    link.click();
  },

  exportGeoJSON: () => {
    const data = {
      type: "FeatureCollection",
      features: Layers.activeFeatures
    };
    const blob = new Blob([JSON.stringify(data)], { type: 'application/geo+json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'filtered_schools.geojson';
    link.click();
  }
};
