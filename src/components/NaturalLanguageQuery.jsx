import React, { useState } from 'react';

const NaturalLanguageQuery = ({ onQuery }) => {
  const [query, setQuery] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const exampleQueries = [
    "How many stocks have opening price between 520 and 550?",
    "What is the highest closing price in the dataset?",
    "Show me stocks where closing price dropped more than 5% from opening",
    "Find the day with the biggest price swing (high - low)",
    "Which days had volume more than 2x the average?",
    "Show me all green candles where close is greater than open",
    "Calculate the average volume on days when price increased",
    "Find patterns where price went up 3 days in a row",
    "What's the correlation between volume and price change?"
  ];

  const handleQuery = async () => {
    if (query.trim()) {
      setIsProcessing(true);
      await onQuery(query);
      setIsProcessing(false);
    }
  };

  const handleExampleClick = (example) => {
    setQuery(example);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleQuery();
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-bold mb-2">🤖 Natural Language Query (AI-Powered)</h2>
      <p className="text-gray-600 text-sm mb-4">
        Ask ANY question about your stock data! Gemini AI will generate custom code and execute it live.
      </p>
      
      <div className="flex mb-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder='e.g., "How many times did the stock reach 530 and bounce back?"'
          className="flex-grow p-3 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          disabled={isProcessing}
        />
        <button 
          onClick={handleQuery} 
          disabled={isProcessing || !query.trim()}
          className="bg-purple-500 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-r-md disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isProcessing ? (
            <span className="flex items-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </span>
          ) : (
            'Run Query'
          )}
        </button>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg">
        <h3 className="font-semibold text-sm text-gray-700 mb-2">💡 Example Queries (click to try):</h3>
        <div className="flex flex-wrap gap-2">
          {exampleQueries.map((example, index) => (
            <button
              key={index}
              onClick={() => handleExampleClick(example)}
              className="text-xs bg-white hover:bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full border border-purple-200 transition-colors"
              disabled={isProcessing}
            >
              {example}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 text-xs text-gray-500">
        <p><strong>🔑 Need API Key?</strong> Visit <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aistudio.google.com/app/apikey</a> to get your free Gemini API key.</p>
        <p className="mt-1"><strong>How it works:</strong> Your question → Gemini AI generates custom JavaScript code → Executes on your data → Shows results instantly!</p>
      </div>
    </div>
  );
};

export default NaturalLanguageQuery;