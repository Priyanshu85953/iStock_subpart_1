import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import { GoogleGenAI } from '@google/genai';
import FileUpload from './components/FileUpload';
import DataTable from './components/DataTable';
import Stats from './components/Stats';
import DateRangeSelector from './components/DateRangeSelector';
import StockChart from './components/StockChart';
import NaturalLanguageQuery from './components/NaturalLanguageQuery';
import GeminiAnalysis from './components/GeminiAnalysis';
import PatternDetection from './components/PatternDetection';
import * as stockAnalysis from './analysis/stockAnalysis';

function App() {
  const [allData, setAllData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [patterns, setPatterns] = useState(null);
  const [queryResults, setQueryResults] = useState(null);
  const [generatedCode, setGeneratedCode] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);

  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
  const genAI = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

  const handleDataLoaded = (data) => {
    const cleanedData = data.filter(row => row.Timestamp);
    setAllData(cleanedData);
    setFilteredData(cleanedData);
  };

  const handleDateChange = (startDate, endDate) => {
    if (startDate && endDate) {
      const filtered = allData.filter(d => {
        const date = new Date(d.Timestamp);
        return date >= startDate && date <= endDate;
      });
      setFilteredData(filtered);
    }
  };

  const handlePatternsDetected = (detectedPatterns) => {
    setPatterns(detectedPatterns);
  };

  const handleQuery = async (query) => {
    if (!query || query.trim() === '') {
      setQueryResults({ summary: 'Please enter a query.', data: [] });
      return;
    }

    if (filteredData.length === 0) {
      setQueryResults({ summary: 'Please upload stock data first.', data: [] });
      return;
    }

    if (!genAI) {
      setQueryResults({ 
        summary: '❌ API key not configured.\n\n' +
                 'Please get a NEW API key from:\n' +
                 '🔗 https://aistudio.google.com/app/apikey\n\n' +
                 'Then update the .env file with:\n' +
                 'VITE_GEMINI_API_KEY=your_new_key_here', 
        data: [] 
      });
      return;
    }

    try {
      setGeneratedCode(''); // Clear previous code
      setIsExecuting(true);
      console.log('🤖 Sending query to Gemini AI...');
      
      // Get sample of data to show Gemini the structure
      const dataSample = filteredData.slice(0, 3).map(row => 
        `{ Timestamp: "${row.Timestamp}", Open: ${row.Open}, High: ${row.High}, Low: ${row.Low}, Close: ${row.Close}, Volume: ${row.Volume} }`
      ).join(',\n');

      const prompt = `You are a JavaScript code generator for stock data analysis.

**User's Question**: "${query}"

**Dataset Info**:
- Total records: ${filteredData.length}
- Columns: Timestamp, Open, High, Low, Close, Volume
- Sample data:
${dataSample}

**Your Task**: Generate ONLY executable JavaScript code that:
1. Analyzes the array called 'data' (with the structure shown above)
2. Filters/processes data to answer the user's question
3. Returns an object with two properties:
   - summary: A string with detailed findings (use \\n for line breaks)
   - data: An array of matching records (or empty array if not applicable)

**Example** for "How many stocks have opening price between 520 and 550?":
\`\`\`javascript
const result = data.filter(row => {
  const open = parseFloat(row.Open);
  return open >= 520 && open <= 550;
});
const avgOpen = result.length > 0 ? (result.reduce((sum, r) => sum + parseFloat(r.Open), 0) / result.length).toFixed(2) : 0;
const summary = \`Found \${result.length} records where opening price was between 520 and 550.\\nAverage Opening Price: ₹\${avgOpen}\\nPercentage: \${(result.length / data.length * 100).toFixed(2)}%\`;
({ summary, data: result });
\`\`\`

**Important**:
- Return ONLY the JavaScript code, nothing else
- Don't include explanations or markdown
- Use 'data' as the array variable name
- Always return the object: ({ summary, data: ... })
- Make summary informative with statistics
- Format numbers nicely (use toFixed, toLocaleString)

Generate the code now:`;

      const response = await genAI.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });
      
      const responseText = response.text;
      
      console.log('📥 Gemini Response:', responseText);

      // Extract code from markdown code blocks if present
      let code = responseText.trim();
      const codeMatch = responseText.match(/```(?:javascript|js)?\s*\n([\s\S]+?)\n```/);
      if (codeMatch) {
        code = codeMatch[1].trim();
      }

      // Remove any remaining markdown or extra text
      code = code.replace(/^```(?:javascript|js)?\s*\n?/gm, '').replace(/\n?```\s*$/gm, '');

      console.log('🔧 Extracted Code:', code);
      setGeneratedCode(code); // Display the generated code
      
      console.log('⚙️ Executing code...');

      // Execute the generated code safely
      const executeCode = new Function('data', `
        try {
          ${code}
          // Ensure we return the result with proper data
          if (typeof result !== 'undefined') return result;
          if (typeof filteredData !== 'undefined' && typeof summary !== 'undefined') {
            return { summary, data: filteredData };
          }
          if (typeof summary !== 'undefined') {
            // If only summary is defined, don't return all data
            return { summary, data: [] };
          }
          // Fallback
          return { summary: 'Query executed but no result returned', data: [] };
        } catch (error) {
          return { 
            summary: 'Error executing generated code: ' + error.message, 
            data: [] 
          };
        }
      `);

      const analysisResult = executeCode(filteredData);
      
      // Ensure analysisResult has proper structure
      if (!analysisResult || typeof analysisResult !== 'object') {
        throw new Error('Invalid result format from generated code');
      }
      
      // Make sure data is an array
      if (!Array.isArray(analysisResult.data)) {
        analysisResult.data = [];
      }
      
      console.log('✅ Success! Results:', analysisResult);
      console.log('📊 Filtered data count:', analysisResult.data.length);
      setQueryResults(analysisResult);
      setIsExecuting(false);

    } catch (error) {
      setIsExecuting(false);
      console.error('❌ Error:', error);
      
      let errorMessage = error.message;
      if (error.message.includes('404') || error.message.includes('not found')) {
        errorMessage = '❌ API Key Error!\n\n' +
                      'Your API key is invalid or expired.\n\n' +
                      'Get a NEW API key from:\n' +
                      '🔗 https://aistudio.google.com/app/apikey\n\n' +
                      'Steps:\n' +
                      '1. Visit the link above\n' +
                      '2. Sign in with Google\n' +
                      '3. Click "Create API Key"\n' +
                      '4. Copy the new key\n' +
                      '5. Update .env file: VITE_GEMINI_API_KEY=your_new_key\n' +
                      '6. Restart the server (npm run dev)';
      }
      
      setQueryResults({ 
        summary: errorMessage,
        data: [] 
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 p-4">
      <header className="text-center mb-8">
        <h1 className="text-5xl font-extrabold text-gray-900">Stock Analysis Dashboard</h1>
      </header>
      <main className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="md:col-span-1">
            <FileUpload onDataLoaded={handleDataLoaded} />
          </div>
          <div className="md:col-span-2">
            <Stats data={filteredData} />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
             <DateRangeSelector onDateChange={handleDateChange} />
          </div>
          <div className="lg:col-span-2">
            <StockChart data={filteredData} patterns={patterns} />
          </div>
        </div>
        <div className="mt-8">
          <GeminiAnalysis data={filteredData} />
        </div>
        <div className="mt-8">
          <NaturalLanguageQuery onQuery={handleQuery} />
        </div>
        
        {/* Code Display and Results Side by Side */}
        {(generatedCode || queryResults) && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Generated Code Display */}
            {generatedCode && (
              <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 rounded-xl shadow-2xl border border-gray-700">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white flex items-center">
                    <span className="mr-2">🤖</span> Generated Code (Live)
                  </h3>
                  {isExecuting && (
                    <span className="text-yellow-400 text-sm animate-pulse flex items-center">
                      <svg className="animate-spin h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Executing...
                    </span>
                  )}
                </div>
                <div className="bg-gray-950 rounded-lg p-4 border border-green-900/30 shadow-inner overflow-hidden">
                  <pre className="text-sm leading-relaxed overflow-x-auto max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-green-700 scrollbar-track-gray-800">
                    <code className="language-javascript block whitespace-pre">
                      {generatedCode.split('\n').map((line, index) => (
                        <div key={index} className="hover:bg-gray-800/50 px-2 -mx-2 transition-colors">
                          <span className="select-none text-gray-600 inline-block w-10 text-right mr-4">
                            {index + 1}
                          </span>
                          <span className="text-green-400 font-mono text-sm">
                            {line || ' '}
                          </span>
                        </div>
                      ))}
                    </code>
                  </pre>
                </div>
                <p className="text-gray-400 text-xs mt-3 flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  This code was dynamically generated by Gemini AI
                </p>
              </div>
            )}

            {/* Query Results */}
            {queryResults && (
              <div className="bg-white p-6 rounded-xl shadow-2xl border border-gray-200">
                <h3 className="text-xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="mr-2">📊</span> Execution Result
                </h3>
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-5 rounded-lg border-l-4 border-blue-500 mb-4 shadow-sm">
                  <p className="whitespace-pre-line text-gray-800 font-medium leading-relaxed">{queryResults.summary}</p>
                </div>
                {queryResults.data && queryResults.data.length > 0 && (
                  <div>
                    <p className="text-sm text-gray-600 mb-3 flex items-center font-semibold">
                      <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                        <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                      </svg>
                      Found {queryResults.data.length} matching records
                    </p>
                    <div className="max-h-80 overflow-y-auto overflow-x-auto rounded-lg border border-gray-200 shadow-sm scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-100">
                      <DataTable data={queryResults.data.slice(0, 100)} />
                    </div>
                    {queryResults.data.length > 100 && (
                      <p className="text-xs text-gray-500 mt-2 italic">
                        * Showing first 100 records out of {queryResults.data.length} total matches
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        <PatternDetection data={filteredData} onPatternsDetected={handlePatternsDetected} />
        <div className="mt-8">
          <DataTable data={filteredData} />
        </div>
      </main>
    </div>
  );
}

export default App;
