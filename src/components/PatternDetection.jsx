import React, { useState } from 'react';
import * as stockAnalysis from '../analysis/stockAnalysis';

const PatternDetection = ({ data, onPatternsDetected }) => {
  const [priceA, setPriceA] = useState('');
  const [tolerance, setTolerance] = useState('2');
  const [minPeakHeight, setMinPeakHeight] = useState('5');
  const [results, setResults] = useState(null);
  const [supportResistance, setSupportResistance] = useState(null);
  const [activeTab, setActiveTab] = useState('cycles');

  const handleDetectPatterns = () => {
    const price = parseFloat(priceA);
    const tol = parseFloat(tolerance);
    const peakHeight = parseFloat(minPeakHeight);

    if (isNaN(price) || isNaN(tol) || isNaN(peakHeight)) {
      alert('Please enter valid numbers for all fields.');
      return;
    }

    const analysisResult = stockAnalysis.analyzePriceCycles({
      data,
      anchorPrice: price,
      tolerancePercent: tol,
      minPeakHeight: peakHeight,
    });

    setResults(analysisResult);
    onPatternsDetected(analysisResult);
  };

  const handleFindSupportResistance = () => {
    const result = stockAnalysis.findSupportResistance({
      data,
      threshold: 3,
      tolerance: 1,
    });
    setSupportResistance(result);
  };

  const exportToCSV = (exportData, filename) => {
    if (!exportData || exportData.length === 0) {
      alert('No data to export');
      return;
    }

    const headers = Object.keys(exportData[0]).join(',');
    const rows = exportData.map(row => Object.values(row).join(','));
    const csv = [headers, ...rows].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const exportToJSON = (exportData, filename) => {
    if (!exportData) {
      alert('No data to export');
      return;
    }

    const json = JSON.stringify(exportData, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-bold mb-4">📊 Pattern Detection & Analysis</h2>

      {/* Tabs */}
      <div className="flex mb-6 border-b">
        <button
          onClick={() => setActiveTab('cycles')}
          className={`px-4 py-2 font-semibold ${
            activeTab === 'cycles'
              ? 'border-b-2 border-blue-500 text-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Price Cycles
        </button>
        <button
          onClick={() => setActiveTab('support-resistance')}
          className={`px-4 py-2 font-semibold ${
            activeTab === 'support-resistance'
              ? 'border-b-2 border-blue-500 text-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Support & Resistance
        </button>
      </div>

      {/* Price Cycles Tab */}
      {activeTab === 'cycles' && (
        <div>
          <p className="text-sm text-gray-600 mb-4">
            Detect complete price cycles where the stock reaches a level, rises above it, and returns to the same level.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price Level A</label>
              <input
                type="number"
                placeholder="e.g., 530"
                value={priceA}
                onChange={(e) => setPriceA(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tolerance (%)</label>
              <input
                type="number"
                placeholder="e.g., 2"
                value={tolerance}
                onChange={(e) => setTolerance(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Min Peak Height</label>
              <input
                type="number"
                placeholder="e.g., 5"
                value={minPeakHeight}
                onChange={(e) => setMinPeakHeight(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <button
            onClick={handleDetectPatterns}
            disabled={data.length === 0}
            className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-6 rounded disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            🔍 Detect Cycles
          </button>

          {results && (
            <div className="mt-6">
              <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg mb-4">
                <h3 className="text-xl font-bold mb-3 text-gray-800">📈 Detection Results</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-3 rounded shadow-sm">
                    <p className="text-sm text-gray-600">Cycles Found</p>
                    <p className="text-2xl font-bold text-green-600">{results.stats?.cycleCount || 0}</p>
                  </div>
                  <div className="bg-white p-3 rounded shadow-sm">
                    <p className="text-sm text-gray-600">Avg Duration (days)</p>
                    <p className="text-2xl font-bold text-blue-600">{results.stats?.avgDuration || 0}</p>
                  </div>
                  <div className="bg-white p-3 rounded shadow-sm">
                    <p className="text-sm text-gray-600">Avg Peak Price</p>
                    <p className="text-2xl font-bold text-purple-600">{results.stats?.avgPeak || 0}</p>
                  </div>
                </div>
              </div>

              {results.data && results.data.length > 0 && (
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-gray-700">Cycle Details:</h4>
                    <div className="space-x-2">
                      <button
                        onClick={() => exportToCSV(results.data, 'price-cycles.csv')}
                        className="text-xs bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                      >
                        📥 Export CSV
                      </button>
                      <button
                        onClick={() => exportToJSON(results, 'price-cycles.json')}
                        className="text-xs bg-purple-500 hover:bg-purple-600 text-white px-3 py-1 rounded"
                      >
                        📥 Export JSON
                      </button>
                    </div>
                  </div>
                  <div className="overflow-x-auto max-h-80 overflow-y-auto">
                    <table className="min-w-full divide-y divide-gray-200 text-sm">
                      <thead className="bg-gray-100 sticky top-0">
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-700 uppercase">Start</th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-700 uppercase">End</th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-700 uppercase">Peak</th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-700 uppercase">Duration</th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-700 uppercase">Start Price</th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-700 uppercase">End Price</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {results.data.map((cycle, index) => (
                          <tr key={index} className="hover:bg-gray-50">
                            <td className="px-4 py-2 whitespace-nowrap">{new Date(cycle.start).toLocaleDateString()}</td>
                            <td className="px-4 py-2 whitespace-nowrap">{new Date(cycle.end).toLocaleDateString()}</td>
                            <td className="px-4 py-2 whitespace-nowrap font-semibold text-green-600">{cycle.peak}</td>
                            <td className="px-4 py-2 whitespace-nowrap">{cycle.duration} days</td>
                            <td className="px-4 py-2 whitespace-nowrap">{cycle.startPrice}</td>
                            <td className="px-4 py-2 whitespace-nowrap">{cycle.endPrice}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Support & Resistance Tab */}
      {activeTab === 'support-resistance' && (
        <div>
          <p className="text-sm text-gray-600 mb-4">
            Identify key support and resistance levels based on price touches and frequency.
          </p>
          <button
            onClick={handleFindSupportResistance}
            disabled={data.length === 0}
            className="bg-indigo-500 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            🎯 Find Levels
          </button>

          {supportResistance && (
            <div className="mt-6">
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg mb-4">
                <h3 className="text-xl font-bold mb-2 text-gray-800">🎯 Support & Resistance Levels</h3>
                <p className="text-sm text-gray-600">{supportResistance.summary}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {/* Support Levels */}
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">💚 Support Levels ({supportResistance.support?.length || 0})</h4>
                  {supportResistance.support && supportResistance.support.length > 0 ? (
                    <ul className="space-y-2">
                      {supportResistance.support.slice(0, 5).map((level, index) => (
                        <li key={index} className="flex justify-between items-center bg-white p-2 rounded">
                          <span className="font-semibold text-green-700">${level.level}</span>
                          <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded">{level.touches} touches</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-500">No significant support levels found</p>
                  )}
                </div>

                {/* Resistance Levels */}
                <div className="bg-red-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-2">❤️ Resistance Levels ({supportResistance.resistance?.length || 0})</h4>
                  {supportResistance.resistance && supportResistance.resistance.length > 0 ? (
                    <ul className="space-y-2">
                      {supportResistance.resistance.slice(0, 5).map((level, index) => (
                        <li key={index} className="flex justify-between items-center bg-white p-2 rounded">
                          <span className="font-semibold text-red-700">${level.level}</span>
                          <span className="text-xs bg-red-200 text-red-800 px-2 py-1 rounded">{level.touches} touches</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-500">No significant resistance levels found</p>
                  )}
                </div>
              </div>

              {supportResistance.data && supportResistance.data.length > 0 && (
                <div className="flex justify-end space-x-2">
                  <button
                    onClick={() => exportToCSV(supportResistance.data, 'support-resistance.csv')}
                    className="text-xs bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    📥 Export CSV
                  </button>
                  <button
                    onClick={() => exportToJSON(supportResistance, 'support-resistance.json')}
                    className="text-xs bg-purple-500 hover:bg-purple-600 text-white px-3 py-1 rounded"
                  >
                    📥 Export JSON
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PatternDetection;