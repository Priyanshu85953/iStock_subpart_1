import { GoogleGenAI } from '@google/genai';
import fs from 'fs';
import Papa from 'papaparse';

const API_KEY = 'AIzaSyBkWj_P0gbF_Rn7agGKhYZ5WVr_03zV3pA';
const genAI = new GoogleGenAI({ apiKey: API_KEY });

// Load stock data
const csvContent = fs.readFileSync('./stock_data.csv', 'utf-8');
const { data: parsedData } = Papa.parse(csvContent, { header: true, skipEmptyLines: true });
const stockData = parsedData.filter(row => row.Timestamp);

console.log('╔════════════════════════════════════════════════════════════════╗');
console.log('║        🎯 VISUAL DEMO: AI-POWERED QUERY SYSTEM                ║');
console.log('╚════════════════════════════════════════════════════════════════╝\n');

console.log('📊 Dataset Loaded: ' + stockData.length + ' records\n');

const demoQuery = "What's the average closing price on days when volume was above 50000?";

console.log('═'.repeat(70));
console.log('👤 USER QUESTION:');
console.log('═'.repeat(70));
console.log(`   "${demoQuery}"`);
console.log('═'.repeat(70) + '\n');

async function runDemo() {
  const dataSample = stockData.slice(0, 3).map(row => 
    `{ Timestamp: "${row.Timestamp}", Open: ${row.Open}, High: ${row.High}, Low: ${row.Low}, Close: ${row.Close}, Volume: ${row.Volume} }`
  ).join(',\n');

  const prompt = `You are a JavaScript code generator for stock data analysis.

**User's Question**: "${demoQuery}"

**Dataset Info**:
- Total records: ${stockData.length}
- Columns: Timestamp, Open, High, Low, Close, Volume
- Sample data:
${dataSample}

**Your Task**: Generate ONLY executable JavaScript code that:
1. Analyzes the array called 'data' (with the structure shown above)
2. Filters/processes data to answer the user's question
3. Returns an object with two properties:
   - summary: A string with detailed findings (use \\n for line breaks)
   - data: An array of matching records (or empty array if not applicable)

**Important**:
- Return ONLY the JavaScript code, nothing else
- Don't include explanations or markdown
- Use 'data' as the array variable name
- Always return the object: ({ summary, data: ... })
- Make summary informative with statistics
- Format numbers nicely (use toFixed, toLocaleString)

Generate the code now:`;

  console.log('🤖 Gemini AI is thinking...\n');
  
  const response = await genAI.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt
  });

  let code = response.text.trim();
  const codeMatch = response.text.match(/```(?:javascript|js)?\s*\n([\s\S]+?)\n```/);
  if (codeMatch) {
    code = codeMatch[1].trim();
  }
  code = code.replace(/^```(?:javascript|js)?\s*\n?/gm, '').replace(/\n?```\s*$/gm, '');

  console.log('╔════════════════════════════════════════════════════════════════╗');
  console.log('║              💻 GENERATED CODE (Read-Only)                    ║');
  console.log('╚════════════════════════════════════════════════════════════════╝\n');
  
  console.log('┌────────────────────────────────────────────────────────────────┐');
  code.split('\n').forEach(line => {
    console.log('│ ' + line.padEnd(62) + ' │');
  });
  console.log('└────────────────────────────────────────────────────────────────┘\n');

  console.log('⚡ EXECUTING CODE...\n');

  const executeCode = new Function('data', `
    ${code}
    if (typeof result !== 'undefined') return result;
    if (typeof filteredData !== 'undefined') return { summary, data: filteredData };
    if (typeof summary !== 'undefined') return { summary, data: data };
  `);

  const result = executeCode(stockData);

  console.log('╔════════════════════════════════════════════════════════════════╗');
  console.log('║                    📊 EXECUTION RESULT                        ║');
  console.log('╚════════════════════════════════════════════════════════════════╝\n');
  
  console.log('┌────────────────────────────────────────────────────────────────┐');
  result.summary.split('\n').forEach(line => {
    console.log('│ ' + line.padEnd(62) + ' │');
  });
  console.log('└────────────────────────────────────────────────────────────────┘\n');

  if (result.data && result.data.length > 0) {
    console.log(`📋 Matching Records: ${result.data.length}`);
    console.log('   (Showing first 3 records)\n');
    
    result.data.slice(0, 3).forEach((record, i) => {
      console.log(`   ${i + 1}. Date: ${record.Timestamp}`);
      console.log(`      Open: ₹${record.Open}, Close: ₹${record.Close}, Volume: ${record.Volume}\n`);
    });
  }

  console.log('\n═'.repeat(70));
  console.log('✅ SUCCESS! The query was answered dynamically using AI!');
  console.log('═'.repeat(70));
  console.log('\n🎯 This is exactly what happens in your browser:\n');
  console.log('   1. User types question → LEFT side shows generating code');
  console.log('   2. Gemini generates code → LEFT side displays the code');
  console.log('   3. Code executes → RIGHT side shows "⚡ Executing..."');
  console.log('   4. Result appears → RIGHT side shows the answer');
  console.log('\n💡 Try it now at http://localhost:5174/\n');
}

runDemo().catch(console.error);
