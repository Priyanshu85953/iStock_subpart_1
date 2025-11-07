// Demo stock data for initial display
export const generateDemoData = () => {
  const basePrice = 550;
  const volatility = 20;
  const data = [];
  
  // Generate 60 days of realistic stock data
  const startDate = new Date('2025-01-01');
  
  for (let i = 0; i < 60; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    
    // Create realistic price movement with trends
    const trend = Math.sin(i / 10) * 30;
    const randomWalk = (Math.random() - 0.5) * volatility;
    const close = basePrice + trend + randomWalk;
    const open = close + (Math.random() - 0.5) * 10;
    const high = Math.max(open, close) + Math.random() * 5;
    const low = Math.min(open, close) - Math.random() * 5;
    const volume = Math.floor(10000 + Math.random() * 50000);
    
    data.push({
      Timestamp: date.toISOString(),
      Open: parseFloat(open.toFixed(2)),
      High: parseFloat(high.toFixed(2)),
      Low: parseFloat(low.toFixed(2)),
      Close: parseFloat(close.toFixed(2)),
      Volume: volume
    });
  }
  
  return data;
};

export const demoStockData = generateDemoData();
