export interface ErrorData {
  time: string;
  actual: number;
  predicted: number;
  confidence_lower: number;
  confidence_upper: number;
}

export interface DistributionData {
  value: number;
  frequency: number;
}

export const generateTimeSeriesData = (modelType: string): ErrorData[] => {
  const data: ErrorData[] = [];
  const baseTime = new Date().getTime();
  
  for (let i = 0; i < 50; i++) {
    const time = new Date(baseTime - (49 - i) * 15 * 60 * 1000);
    const actualError = Math.sin(i / 10) * 2 + Math.random() * 0.5;
    
    let predicted = actualError;
    switch (modelType) {
      case 'LSTM':
        predicted = actualError + (Math.random() - 0.5) * 0.3;
        break;
      case 'Transformer':
        predicted = actualError + (Math.random() - 0.5) * 0.2;
        break;
      case 'GP':
        predicted = actualError + (Math.random() - 0.5) * 0.4;
        break;
    }
    
    data.push({
      time: time.toISOString().substr(11, 5),
      actual: Number(actualError.toFixed(3)),
      predicted: Number(predicted.toFixed(3)),
      confidence_lower: Number((predicted - 0.5).toFixed(3)),
      confidence_upper: Number((predicted + 0.5).toFixed(3))
    });
  }
  
  return data;
};

export const generateDistributionData = (): DistributionData[] => {
  const data: DistributionData[] = [];
  for (let i = -4; i <= 4; i += 0.2) {
    const frequency = Math.exp(-(i * i) / 2) / Math.sqrt(2 * Math.PI);
    data.push({
      value: Number(i.toFixed(1)),
      frequency: Number((frequency * 100).toFixed(2))
    });
  }
  return data;
};

export const satelliteOptions = [
  { value: 'GEO-1', label: 'GEO-1 (Geostationary)' },
  { value: 'MEO-2', label: 'MEO-2 (Medium Earth Orbit)' },
  { value: 'LEO-3', label: 'LEO-3 (Low Earth Orbit)' },
];

export const horizonOptions = [
  { value: '15m', label: '15 minutes' },
  { value: '30m', label: '30 minutes' },
  { value: '1h', label: '1 hour' },
  { value: '2h', label: '2 hours' },
  { value: '24h', label: '24 hours' },
];