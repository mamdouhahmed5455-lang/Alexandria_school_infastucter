const Symbology = {
  activeRenderer: 'single',
  jenksBreaks: [],
  
  init: () => {
    // Calculate Jenks breaks for graduated symbols based on Students
    const studentsData = Layers.schoolsGeoJSON.features.map(f => f.properties.schools_joined_Students || 0);
    Symbology.jenksBreaks = Utils.getJenksBreaks(studentsData, 5); // 5 classes

    // Listen to switcher
    document.querySelectorAll('input[name="renderer"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        Symbology.activeRenderer = e.target.value;
        Layers.updateLayer();
        Legend.update();
      });
    });
  },

  getStyle: (feature) => {
    const props = feature.properties;
    
    // Default Base Style
    let style = {
      radius: 6,
      fillColor: '#3b82f6',
      color: '#ffffff',
      weight: 1,
      opacity: 1,
      fillOpacity: 0.8
    };

    switch(Symbology.activeRenderer) {
      case 'single':
        // Default style applies
        break;
        
      case 'categorized':
        // Based on schools_joined_School_Type
        style.fillColor = Utils.getCategoryColor(props.schools_joined_School_Type);
        break;
        
      case 'graduated':
        // Based on schools_joined_Students (Color Ramp)
        const students = props.schools_joined_Students || 0;
        let colorIdx = 0;
        for(let i=1; i<Symbology.jenksBreaks.length; i++) {
          if(students <= Symbology.jenksBreaks[i]) {
            colorIdx = i - 1;
            break;
          }
        }
        style.fillColor = Utils.getColorRamp(colorIdx, 5);
        break;
        
      case 'rule':
        // Rule-Based: Color by Score, Size by Students
        const score = props.schools_joined_Overall_Score || 0;
        const st = props.schools_joined_Students || 0;
        
        style.fillColor = Utils.getScoreColor(score);
        
        // Size rules based on QGIS
        if(st <= 357) style.radius = 4;
        else if(st <= 747) style.radius = 7;
        else if(st <= 1217) style.radius = 11;
        else if(st <= 1518) style.radius = 15;
        else style.radius = 20;
        
        // Outline for low score (needs maintenance)
        if (score < 83) {
          style.color = '#ef4444';
          style.weight = 2;
        } else {
          style.color = '#ffffff';
          style.weight = 1;
        }
        break;
    }
    
    return style;
  }
};
