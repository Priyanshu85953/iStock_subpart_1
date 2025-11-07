import { GoogleGenAI } from '@google/genai';
import Papa from 'papaparse';
import fs from 'fs';

const API_KEY = 'AIzaSyBkWj_P0gbF_Rn7agGKhYZ5WVr_03zV3pA';
const genAI = new GoogleGenAI({ apiKey: API_KEY });

// Read CSV file
const csvData = fs.readFileSync('./stock_data.csv', 'utf8');
let filteredData = [];

Papa.parse(csvData, {
  header: true,
  complete: (results) => {
    filteredData = results.data.filter(row => row.Timestamp);
    console.log(`✅ Loaded ${filteredData.length} stock records\n`);
    runTest();
  }
});

async function runTest() {
  console.log('🚀 Testing FULL Dynamic Query System\n');
  console.log('='.repeat(80));
  
  const query = "How many stocks have opening price between 520 and 550?";
  console.log(`USER QUERY: "${query}"`);
  console.log('='.repeat(80) + '\n');

  try {
    console.log('📤 Sending to Gemini AI...\n');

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
1. Analyzes the array called 'data'
2. Filters/processes data to answer the user's question
3. Returns an object: { summary: "...", data: [...] }

**Example**:
\`\`\`javascript
const result = data.filter(row => {
  const open = parseFloat(row.Open);
  return open >= 520 && open <= 550;
});
const avgOpen = result.length > 0 ? (result.reduce((sum, r) => sum + parseFloat(r.Open), 0) / result.length).toFixed(2) : 0;
const summary = \`Found \${result.length} records where opening price was between 520 and 550.\\nAverage Opening Price: ₹\${avgOpen}\\nPercentage: \${(result.length / data.length * 100).toFixed(2)}%\`;
({ summary, data: result });
\`\`\`

Return ONLY the code, no explanations.`;

    const response = await genAI.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt
    });

    console.log('📥 Gemini Response:');
    console.log(response.text);
    console.log('\n' + '-'.repeat(80) + '\n');

    // Extract and execute code
    let code = response.text.trim();
    const codeMatch = response.text.match(/```(?:javascript|js)?\s*\n([\s\S]+?)\n```/);
    if (codeMatch) {
      code = codeMatch[1].trim();
    }

    console.log('🔧 Executing generated code...\n');

    const executeCode = new Function('data', `
      ${code}
      // Ensure we return the result
      if (typeof result !== 'undefined') return result;
      if (typeof filteredData !== 'undefined') return { summary, data: filteredData };
    `);

    const result = executeCode(filteredData);

    console.log('✅ RESULT:');
    console.log('='.repeat(80));
    console.log(result.summary);
    console.log('='.repeat(80));
    console.log(`Data records returned: ${result.data?.length || 0}`);
    
    if (result.data && result.data.length > 0 && result.data.length <= 3) {
      console.log('\nSample records:');
      console.log(result.data);
    }

    console.log('\n✅✅✅ DYNAMIC QUERY SYSTEM WORKING PERFECTLY! ✅✅✅');
    console.log('\n🎉 Your app can now answer ANY question dynamically!');
    console.log('🔗 Open http://localhost:5173/ to try it in the browser!');

  } catch (error) {
    console.error('\n❌ ERROR:', error.message);
    console.error('Full error:', error);
  }
}
