import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

const GeminiAnalysis = ({ data }) => {
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

  const handleAnalysis = async () => {
    if (!API_KEY) {
      alert('Gemini API key is not configured. Please set it in your .env file.');
      return;
    }

    setLoading(true);
    const genAI = new GoogleGenAI({ apiKey: API_KEY });

    // Prepare comprehensive data summary for analysis
    const dataSlice = data.slice(0, 100);
    const priceStats = {
      minClose: Math.min(...data.map(d => d.Close)),
      maxClose: Math.max(...data.map(d => d.Close)),
      avgClose: (data.reduce((sum, d) => sum + d.Close, 0) / data.length).toFixed(2),
      totalVolume: data.reduce((sum, d) => sum + (d.Volume || 0), 0),
      startDate: data[0]?.Timestamp,
      endDate: data[data.length - 1]?.Timestamp,
      totalRecords: data.length
    };

    const prompt = `Analyze this stock data and provide comprehensive insights:

Summary Statistics:
- Date Range: ${priceStats.startDate} to ${priceStats.endDate}
- Total Records: ${priceStats.totalRecords}
- Price Range: ${priceStats.minClose} - ${priceStats.maxClose}
- Average Price: ${priceStats.avgClose}
- Total Volume: ${priceStats.totalVolume}

Sample Data (first 100 records): ${JSON.stringify(dataSlice)}

Please provide:
1. Overall trend analysis (bullish/bearish/sideways)
2. Notable price patterns or cycles
3. Support and resistance levels
4. Volatility assessment
5. Trading recommendations based on the data`;

    try {
      const response = await genAI.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });
      setAnalysis(response.text);
    } catch (error) {
      console.error('Error with Gemini API:', error);
      setAnalysis('Failed to retrieve analysis. Error: ' + error.message);
    }
    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">AI-Powered Analysis</h2>
      <button onClick={handleAnalysis} disabled={loading || data.length === 0} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        {loading ? 'Analyzing...' : 'Get AI Insights'}
      </button>
      {analysis && <div className="mt-4 p-4 bg-gray-100 rounded-lg">{analysis}</div>}
    </div>
  );
};

export default GeminiAnalysis;