import React, { useState } from 'react';
import { 
  LineChart, 
  Line, 
  BarChart,
  Bar,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  ReferenceArea,
  ReferenceLine,
  ComposedChart
} from 'recharts';

const StockChart = ({ data, patterns }) => {
  const [showVolume, setShowVolume] = useState(false);
  const [showMA, setShowMA] = useState({ sma20: false, sma50: false, ema12: false });

  if (data.length === 0) return null;

  // Calculate moving averages
  const calculateSMA = (data, period) => {
    return data.map((row, index) => {
      if (index < period - 1) return null;
      const slice = data.slice(index - period + 1, index + 1);
      const sum = slice.reduce((acc, val) => acc + val.Close, 0);
      return (sum / period).toFixed(2);
    });
  };

  const calculateEMA = (data, period) => {
    const k = 2 / (period + 1);
    let ema = null;
    return data.map((row, index) => {
      if (index < period - 1) return null;
      if (index === period - 1) {
        const slice = data.slice(0, period);
        const sum = slice.reduce((acc, val) => acc + val.Close, 0);
        ema = sum / period;
        return ema.toFixed(2);
      }
      ema = (row.Close - ema) * k + ema;
      return ema.toFixed(2);
    });
  };

  const sma20 = showMA.sma20 ? calculateSMA(data, 20) : null;
  const sma50 = showMA.sma50 ? calculateSMA(data, 50) : null;
  const ema12 = showMA.ema12 ? calculateEMA(data, 12) : null;

  const chartData = data.map((d, index) => ({
    date: new Date(d.Timestamp).toLocaleDateString(),
    timestamp: d.Timestamp,
    close: parseFloat(d.Close.toFixed(2)),
    volume: d.Volume || 0,
    sma20: sma20 ? parseFloat(sma20[index]) : null,
    sma50: sma50 ? parseFloat(sma50[index]) : null,
    ema12: ema12 ? parseFloat(ema12[index]) : null,
  }));

  // Extract support/resistance levels from patterns if available
  const supportLevels = patterns?.support?.slice(0, 3) || [];
  const resistanceLevels = patterns?.resistance?.slice(0, 3) || [];

  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-300 rounded shadow-lg text-sm">
          <p className="font-semibold">{payload[0].payload.date}</p>
          <p className="text-blue-600">Close: ${payload[0].value}</p>
          {showVolume && <p className="text-purple-600">Volume: {payload[0].payload.volume.toLocaleString()}</p>}
          {showMA.sma20 && payload[0].payload.sma20 && <p className="text-green-600">SMA(20): ${payload[0].payload.sma20}</p>}
          {showMA.sma50 && payload[0].payload.sma50 && <p className="text-orange-600">SMA(50): ${payload[0].payload.sma50}</p>}
          {showMA.ema12 && payload[0].payload.ema12 && <p className="text-pink-600">EMA(12): ${payload[0].payload.ema12}</p>}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">📈 Stock Price Chart</h2>
        
        {/* Chart Controls */}
        <div className="flex items-center space-x-4">
          <label className="flex items-center space-x-1 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={showVolume}
              onChange={(e) => setShowVolume(e.target.checked)}
              className="rounded"
            />
            <span>Volume</span>
          </label>
          
          <div className="flex items-center space-x-2 border-l pl-4">
            <span className="text-sm font-semibold text-gray-700">MA:</span>
            <label className="flex items-center space-x-1 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={showMA.sma20}
                onChange={(e) => setShowMA({...showMA, sma20: e.target.checked})}
                className="rounded"
              />
              <span className="text-green-600">SMA(20)</span>
            </label>
            <label className="flex items-center space-x-1 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={showMA.sma50}
                onChange={(e) => setShowMA({...showMA, sma50: e.target.checked})}
                className="rounded"
              />
              <span className="text-orange-600">SMA(50)</span>
            </label>
            <label className="flex items-center space-x-1 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={showMA.ema12}
                onChange={(e) => setShowMA({...showMA, ema12: e.target.checked})}
                className="rounded"
              />
              <span className="text-pink-600">EMA(12)</span>
            </label>
          </div>
        </div>
      </div>

      {/* Main Price Chart */}
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 12 }}
            interval={Math.floor(chartData.length / 10)}
          />
          <YAxis 
            yAxisId="price"
            domain={['auto', 'auto']}
            tick={{ fontSize: 12 }}
          />
          {showVolume && (
            <YAxis 
              yAxisId="volume"
              orientation="right"
              tick={{ fontSize: 12 }}
            />
          )}
          <Tooltip content={<CustomTooltip />} />
          <Legend />

          {/* Support and Resistance Lines */}
          {supportLevels.map((level, index) => (
            <ReferenceLine 
              key={`support-${index}`}
              y={parseFloat(level.level)} 
              yAxisId="price"
              stroke="green" 
              strokeDasharray="5 5"
              label={{ value: `Support: $${level.level}`, position: 'left', fill: 'green', fontSize: 11 }}
            />
          ))}
          {resistanceLevels.map((level, index) => (
            <ReferenceLine 
              key={`resistance-${index}`}
              y={parseFloat(level.level)} 
              yAxisId="price"
              stroke="red" 
              strokeDasharray="5 5"
              label={{ value: `Resistance: $${level.level}`, position: 'left', fill: 'red', fontSize: 11 }}
            />
          ))}

          {/* Price Cycles as shaded areas */}
          {patterns?.cycles?.map((cycle, index) => {
            const startIndex = chartData.findIndex(d => d.timestamp === cycle.start);
            const endIndex = chartData.findIndex(d => d.timestamp === cycle.end);
            if (startIndex !== -1 && endIndex !== -1) {
              return (
                <ReferenceArea 
                  key={`cycle-${index}`}
                  x1={chartData[startIndex]?.date}
                  x2={chartData[endIndex]?.date}
                  yAxisId="price"
                  stroke="#ff7300" 
                  strokeOpacity={0.3}
                  fill="#ff7300"
                  fillOpacity={0.1}
                />
              );
            }
            return null;
          })}

          {/* Volume bars */}
          {showVolume && (
            <Bar 
              dataKey="volume" 
              yAxisId="volume"
              fill="#8884d8" 
              opacity={0.3}
              name="Volume"
            />
          )}

          {/* Price line */}
          <Line 
            type="monotone" 
            dataKey="close" 
            yAxisId="price"
            stroke="#2563eb" 
            strokeWidth={2}
            dot={false}
            name="Close Price"
            activeDot={{ r: 6 }}
          />

          {/* Moving Averages */}
          {showMA.sma20 && (
            <Line 
              type="monotone" 
              dataKey="sma20" 
              yAxisId="price"
              stroke="#22c55e" 
              strokeWidth={1.5}
              dot={false}
              name="SMA(20)"
            />
          )}
          {showMA.sma50 && (
            <Line 
              type="monotone" 
              dataKey="sma50" 
              yAxisId="price"
              stroke="#f97316" 
              strokeWidth={1.5}
              dot={false}
              name="SMA(50)"
            />
          )}
          {showMA.ema12 && (
            <Line 
              type="monotone" 
              dataKey="ema12" 
              yAxisId="price"
              stroke="#ec4899" 
              strokeWidth={1.5}
              dot={false}
              name="EMA(12)"
            />
          )}
        </ComposedChart>
      </ResponsiveContainer>

      {/* Chart Legend */}
      <div className="mt-4 text-xs text-gray-600 bg-gray-50 p-3 rounded">
        <p><strong>Chart Features:</strong></p>
        <ul className="list-disc list-inside mt-1 space-y-1">
          <li><span className="text-green-600 font-semibold">Green dashed lines</span> indicate support levels</li>
          <li><span className="text-red-600 font-semibold">Red dashed lines</span> indicate resistance levels</li>
          <li><span className="text-orange-600 font-semibold">Orange shaded areas</span> show detected price cycles</li>
          <li>Toggle moving averages and volume to customize your view</li>
        </ul>
      </div>
    </div>
  );
};

export default StockChart;