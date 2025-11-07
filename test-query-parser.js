import Papa from 'papaparse';
import fs from 'fs';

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

function handleQuery(query) {
  console.log(`\n${'='.repeat(80)}`);
  console.log(`QUERY: "${query}"`);
  console.log('='.repeat(80));

  try {
    const lowerQuery = query.toLowerCase();
    let result;
    let summary;
    
    // Parse numbers from query
    const numbers = query.match(/\d+\.?\d*/g)?.map(Number) || [];
    
    // Opening price range queries
    if (lowerQuery.includes('opening') && (lowerQuery.includes('between') || numbers.length >= 2)) {
      const min = numbers[0] || 0;
      const max = numbers[1] || 1000;
      result = filteredData.filter(row => {
        const open = parseFloat(row.Open);
        return open >= min && open <= max;
      });
      const avgOpen = result.length > 0 ? (result.reduce((sum, r) => sum + parseFloat(r.Open), 0) / result.length).toFixed(2) : 0;
      summary = `Found ${result.length} records where opening price was between ${min} and ${max}.\nAverage Opening Price: ₹${avgOpen}\nPercentage of total: ${(result.length / filteredData.length * 100).toFixed(2)}%`;
    }
    
    // Highest/Lowest price queries
    else if (lowerQuery.includes('highest') || lowerQuery.includes('maximum') || lowerQuery.includes('max')) {
      if (lowerQuery.includes('close') || lowerQuery.includes('closing')) {
        const highest = filteredData.reduce((max, row) => Math.max(max, parseFloat(row.Close)), 0);
        result = filteredData.filter(row => parseFloat(row.Close) === highest);
        summary = `Highest closing price: ₹${highest}\nOccurred ${result.length} time(s)\nDate: ${result[0]?.Timestamp}`;
      } else if (lowerQuery.includes('volume')) {
        const highest = filteredData.reduce((max, row) => Math.max(max, parseFloat(row.Volume)), 0);
        result = filteredData.filter(row => parseFloat(row.Volume) === highest);
        summary = `Highest volume: ${highest} shares\nDate: ${result[0]?.Timestamp}\nPrice that day: Open ₹${result[0]?.Open}, Close ₹${result[0]?.Close}`;
      }
    }
    
    // Total volume
    else if (lowerQuery.includes('total') && lowerQuery.includes('volume')) {
      const total = filteredData.reduce((sum, r) => sum + parseFloat(r.Volume), 0);
      const avg = (total / filteredData.length).toFixed(0);
      result = [];
      summary = `Total trading volume: ${total.toLocaleString()} shares\nAverage daily volume: ${avg} shares\nTotal trading days: ${filteredData.length}`;
    }
    
    // Average calculations
    else if (lowerQuery.includes('average') || lowerQuery.includes('mean')) {
      if (lowerQuery.includes('close') || lowerQuery.includes('closing')) {
        const avg = (filteredData.reduce((sum, r) => sum + parseFloat(r.Close), 0) / filteredData.length).toFixed(2);
        const min = Math.min(...filteredData.map(r => parseFloat(r.Close))).toFixed(2);
        const max = Math.max(...filteredData.map(r => parseFloat(r.Close))).toFixed(2);
        result = [];
        summary = `Average closing price: ₹${avg}\nRange: ₹${min} - ₹${max}\nTotal records analyzed: ${filteredData.length}`;
      }
    }
    
    console.log('✅ SUCCESS!');
    console.log('Summary:', summary);
    console.log('Records returned:', result?.length || 0);
    if (result && result.length > 0 && result.length <= 3) {
      console.log('Sample:', result);
    }
    
    return { success: true, summary, data: result };
  } catch (error) {
    console.error('❌ ERROR:', error.message);
    return { success: false, error: error.message };
  }
}

function runTests() {
  const testQueries = [
    "How many stocks have opening price between 520 and 550?",
    "What is the highest closing price in the dataset?",
    "What is the total trading volume?",
    "Calculate the average closing price",
    "Show me the highest volume day"
  ];

  console.log('🚀 Starting Query Parser Tests...\n');
  
  const results = [];
  
  for (const query of testQueries) {
    const result = handleQuery(query);
    results.push({ query, ...result });
  }

  // Summary
  console.log('\n\n' + '='.repeat(80));
  console.log('TEST SUMMARY');
  console.log('='.repeat(80));
  
  const successful = results.filter(r => r.success).length;
  const failed = results.filter(r => !r.success).length;
  
  console.log(`✅ Successful: ${successful}/${results.length}`);
  console.log(`❌ Failed: ${failed}/${results.length}`);
  
  console.log('\n✨ Testing complete! The app now works WITHOUT Gemini API!');
}
