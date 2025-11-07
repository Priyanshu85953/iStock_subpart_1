import { GoogleGenerativeAI } from '@google/generative-ai';
import Papa from 'papaparse';
import fs from 'fs';

// Load API key
const API_KEY = 'AIzaSyBGcChRqGoYqXLzLmAzADs3HE7ZVFbM3t4';
const genAI = new GoogleGenerativeAI(API_KEY);

// Read CSV file
const csvData = fs.readFileSync('./stock_data.csv', 'utf8');
let filteredData = [];

Papa.parse(csvData, {
  header: true,
  complete: (results) => {
    filteredData = results.data.filter(row => row.Timestamp);
    console.log(`✅ Loaded ${filteredData.length} stock records\n`);
    runTests();
  }
});

async function testQuery(query, testNumber) {
  console.log(`\n${'='.repeat(80)}`);
  console.log(`TEST ${testNumber}: "${query}"`);
  console.log('='.repeat(80));

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

    const prompt = `You are a stock data analyst. I have stock data with columns: Timestamp, Open, High, Low, Close, Volume.

The user asked: "${query}"

Generate JavaScript code that filters/analyzes this data. The data is in an array called 'filteredData' where each item has properties: Timestamp, Open, High, Low, Close, Volume.

Return ONLY executable JavaScript code that:
1. Filters or analyzes filteredData
2. Stores result in a variable called 'result'
3. Creates a 'summary' string explaining the findings
4. Returns an object: { summary: summary, data: result }

Example for "stocks with opening price between 520 and 550":
\`\`\`javascript
const result = filteredData.filter(row => {
  const open = parseFloat(row.Open);
  return open >= 520 && open <= 550;
});
const summary = \`Found \${result.length} records where opening price was between 520 and 550.\\nAverage Open: \${(result.reduce((sum, r) => sum + parseFloat(r.Open), 0) / result.length).toFixed(2)}\`;
({ summary, data: result });
\`\`\`

Return ONLY the JavaScript code, no explanations.`;

    console.log('📤 Sending request to Gemini API...');
    
    // Retry logic for rate limiting
    let result;
    let retries = 3;
    while (retries > 0) {
      try {
        result = await model.generateContent(prompt);
        break; // Success, exit retry loop
      } catch (error) {
        if (error.status === 429 && retries > 1) {
          console.log(`⚠️ Rate limited. Waiting 10 seconds before retry... (${retries - 1} retries left)`);
          await new Promise(resolve => setTimeout(resolve, 10000));
          retries--;
        } else {
          throw error; // Re-throw if not rate limit or no retries left
        }
      }
    }
    
    const responseText = result.response.text();
    
    console.log('\n📥 Gemini Response:');
    console.log(responseText);

    // Extract code from markdown code blocks
    let code = responseText;
    const codeMatch = responseText.match(/```(?:javascript)?\n([\s\S]+?)\n```/);
    if (codeMatch) {
      code = codeMatch[1];
    }

    console.log('\n🔧 Extracted Code:');
    console.log(code);

    // Execute the generated code
    console.log('\n⚙️ Executing code...');
    
    // Add 'return' before the final object literal if needed
    let processedCode = code.trim();
    if (processedCode.match(/\({[\s\S]*}\);?\s*$/)) {
      // Code ends with ({ ... }) - add return before it
      processedCode = processedCode.replace(/\(({[\s\S]*})\);?\s*$/, 'return $1;');
    }
    
    // Use Function constructor like App.jsx does
    const executeCode = new Function('data', `
      try {
        const filteredData = data;
        ${processedCode}
        // Ensure we return the result with proper data
        if (typeof result !== 'undefined') return result;
        if (typeof filteredData !== 'undefined' && typeof summary !== 'undefined') {
          return { summary, data: filteredData };
        }
        if (typeof summary !== 'undefined') {
          return { summary, data: [] };
        }
        return { summary: 'Query executed but no result returned', data: [] };
      } catch (error) {
        return { 
          summary: 'Error executing generated code: ' + error.message, 
          data: [] 
        };
      }
    `);
    
    const analysisResult = executeCode(filteredData);
    
    console.log('\n✅ SUCCESS! Results:');
    console.log('Summary:', analysisResult.summary);
    console.log('Data rows returned:', analysisResult.data?.length || 0);
    if (analysisResult.data?.length > 0 && analysisResult.data.length <= 5) {
      console.log('Sample data:', analysisResult.data);
    }

    return { success: true, result: analysisResult };
  } catch (error) {
    console.error('\n❌ ERROR:', error.message);
    console.error('Full error:', error);
    return { success: false, error: error.message };
  }
}

async function runTests() {
  const testQueries = [
    "How many stocks have opening price between 520 and 550?",
    "What is the highest closing price in the dataset?",
    "Show me all records where volume is greater than 5000",
    "Calculate the average closing price",
    "Find stocks where closing price is higher than opening price",
    "What is the total trading volume?",
    "Show me the top 5 highest volume trading days",
    "How many times did the price close above 540?"
  ];

  console.log('\n🚀 Starting Gemini API Tests...\n');
  console.log(`Dataset info:`);
  console.log(`- Total records: ${filteredData.length}`);
  console.log(`- Date range: ${filteredData[0]?.Timestamp} to ${filteredData[filteredData.length-1]?.Timestamp}`);
  
  const results = [];
  
  for (let i = 0; i < testQueries.length; i++) {
    const result = await testQuery(testQueries[i], i + 1);
    results.push({ query: testQueries[i], ...result });
    
    // Wait 10 seconds between requests to avoid rate limiting
    if (i < testQueries.length - 1) {
      console.log('\n⏳ Waiting 10 seconds before next test...');
      await new Promise(resolve => setTimeout(resolve, 10000));
    }
  }

  // Summary
  console.log('\n\n' + '='.repeat(80));
  console.log('TEST SUMMARY');
  console.log('='.repeat(80));
  
  const successful = results.filter(r => r.success).length;
  const failed = results.filter(r => !r.success).length;
  
  console.log(`✅ Successful: ${successful}/${results.length}`);
  console.log(`❌ Failed: ${failed}/${results.length}`);
  
  if (failed > 0) {
    console.log('\nFailed queries:');
    results.filter(r => !r.success).forEach((r, i) => {
      console.log(`${i + 1}. "${r.query}"`);
      console.log(`   Error: ${r.error}`);
    });
  }
  
  console.log('\n✨ Testing complete!');
}
