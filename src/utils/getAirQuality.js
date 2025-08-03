


export function getAirQuality(values) {
    const breakpoints = {
      so2:   [[0, 20], [20, 80], [80, 250], [250, 350], [350, Infinity]],
      no2:   [[0, 40], [40, 70], [70, 150], [150, 200], [200, Infinity]],
      pm10:  [[0, 20], [20, 50], [50, 100], [100, 200], [200, Infinity]],
      pm2_5: [[0, 10], [10, 25], [25, 50], [50, 75], [75, Infinity]],
      o3:    [[0, 60], [60, 100], [100, 140], [140, 180], [180, Infinity]],
      co:    [[0, 4400], [4400, 9400], [9400, 12400], [12400, 15400], [15400, Infinity]]
    };
  
    const indexLabels = ['Good', 'Fair', 'Moderate', 'Poor', 'Very Poor'];
  
    const getIndex = (pollutant, value) => {
      const ranges = breakpoints[pollutant];
      for (let i = 0; i < ranges.length; i++) {
        if (value >= ranges[i][0] && value < ranges[i][1]) return i + 1;
      }
      return 5;
    };
  
    let indices = [];
  
    for (let pollutant in breakpoints) {
      const val = values[pollutant];
      if (val !== undefined) {
        indices.push(getIndex(pollutant, val));
      }
    }
  
    const maxIndex = Math.max(...indices);
    return {
      index: maxIndex,
      quality: indexLabels[maxIndex - 1]
    };
  }