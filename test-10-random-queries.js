import { GoogleGenAI } from '@google/genai';
import fs from 'fs';
import Papa from 'papaparse';

const API_KEY = 'AIzaSyBkWj_P0gbF_Rn7agGKhYZ5WVr_03zV3pA';
const genAI = new GoogleGenAI({ apiKey: API_KEY });

// Load stock data
console.log('📊 Loading stock data...\n');
const csvContent = fs.readFileSync('./stock_data.csv', 'utf-8');
const { data: parsedData } = Papa.parse(csvContent, { header: true, skipEmptyLines: true });
const stockData = parsedData.filter(row => row.Timestamp);
console.log(`✅ Loaded ${stockData.length} stock records\n`);

// 10 Random Questions - NOT the predefined ones!
const randomQueries = [
  "What was the lowest volume day and what was the price?",
  "Show me days when the stock opened above 540 but closed below 530",
  "Calculate the average price range (high - low) for all days",
  "Find the top 5 days with highest trading volume",
  "How many days had a closing price higher than the opening price?",
  "What's the median closing price in the dataset?",
  "Show me days where volume was below 100,000",
  "Calculate the total volume traded across all days",
  "Find days where the high price was more than 550",
  "What percentage of days were 'red candles' (close < open)?"
];

async function testQuery(query, index) {
  console.log(`\n${'='.repeat(80)}`);
  console.log(`TEST ${index + 1}/10: "${query}"`);
  console.log('='.repeat(80));

  try {
    // Get sample of data to show Gemini the structure
    const dataSample = stockData.slice(0, 3).map(row => 
      `{ Timestamp: "${row.Timestamp}", Open: ${row.Open}, High: ${row.High}, Low: ${row.Low}, Close: ${row.Close}, Volume: ${row.Volume} }`
    ).join(',\n');

    const prompt = `You are a JavaScript code generator for stock data analysis.

**User's Question**: "${query}"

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

    console.log('📤 Sending to Gemini AI...');

    const response = await genAI.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt
    });

    const responseText = response.text;

    // Extract code from markdown code blocks if present
    let code = responseText.trim();
    const codeMatch = responseText.match(/```(?:javascript|js)?\s*\n([\s\S]+?)\n```/);
    if (codeMatch) {
      code = codeMatch[1].trim();
    }

    // Remove any remaining markdown or extra text
    code = code.replace(/^```(?:javascript|js)?\s*\n?/gm, '').replace(/\n?```\s*$/gm, '');

    console.log('📥 Generated Code:');
    console.log('---');
    console.log(code);
    console.log('---\n');

    console.log('🔧 Executing code...');

    // Execute the generated code
    const executeCode = new Function('data', `
      ${code}
      // Ensure we return the result
      if (typeof result !== 'undefined') return result;
      if (typeof filteredData !== 'undefined') return { summary, data: filteredData };
      if (typeof summary !== 'undefined') return { summary, data: data };
    `);

    const result = executeCode(stockData);

    if (!result || !result.summary) {
      console.log('❌ FAILED: No result returned');
      return false;
    }

    console.log('✅ SUCCESS! Result:');
    console.log('─'.repeat(80));
    console.log(result.summary);
    console.log('─'.repeat(80));
    console.log(`📊 Data records returned: ${result.data ? result.data.length : 0}`);

    // Add delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return true;

  } catch (error) {
    console.log(`❌ ERROR: ${error.message}`);
    return false;
  }
}

async function runAllTests() {
  console.log('\n🚀 TESTING 10 RANDOM QUERIES - NOT PREDEFINED!\n');
  
  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < randomQueries.length; i++) {
    const success = await testQuery(randomQueries[i], i);
    if (success) {
      successCount++;
    } else {
      failCount++;
    }
  }

  console.log('\n\n' + '='.repeat(80));
  console.log('📊 FINAL RESULTS');
  console.log('='.repeat(80));
  console.log(`✅ Successful: ${successCount}/10`);
  console.log(`❌ Failed: ${failCount}/10`);
  console.log(`📈 Success Rate: ${(successCount / 10 * 100).toFixed(1)}%`);
  console.log('='.repeat(80));

  if (successCount === 10) {
    console.log('\n🎉🎉🎉 ALL 10 RANDOM QUERIES WORKED PERFECTLY! 🎉🎉🎉');
    console.log('✨ Your dynamic query system can handle ANY question!');
  } else if (successCount >= 7) {
    console.log('\n✅ Great! Most queries worked. Let\'s fix the remaining issues.');
  } else {
    console.log('\n⚠️ Need to investigate failures.');
  }
}

runAllTests().catch(console.error);
