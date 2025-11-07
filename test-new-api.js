import { GoogleGenAI } from '@google/genai';

const API_KEY = 'AIzaSyBkWj_P0gbF_Rn7agGKhYZ5WVr_03zV3pA';

async function testNewAPI() {
  console.log('🔑 Testing NEW Gemini API (@google/genai package)\n');
  
  try {
    // Initialize client with API key
    const client = new GoogleGenAI({ apiKey: API_KEY });
    
    console.log('📤 Sending test request to Gemini 2.5 Flash...\n');
    
    // Test with simple request
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: 'Say hello in one word'
    });
    
    console.log('✅ SUCCESS! API is working!\n');
    console.log('Response:', response.text);
    console.log('\n🧪 Testing with stock analysis query...\n');
    
    // Test with code generation
    const codeResponse = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate JavaScript code that filters an array called 'data' to find records where Open price is between 520 and 550. 

Return ONLY the code in this exact format:
\`\`\`javascript
const result = data.filter(row => {
  const open = parseFloat(row.Open);
  return open >= 520 && open <= 550;
});
const summary = \`Found \${result.length} records\`;
({ summary, data: result });
\`\`\``
    });
    
    console.log('📥 Generated Code:');
    console.log(codeResponse.text);
    
    console.log('\n✅✅✅ YOUR API KEY WORKS PERFECTLY! ✅✅✅');
    console.log('Model: gemini-2.5-flash (Latest)');
    
  } catch (error) {
    console.error('❌ ERROR:', error.message);
    console.error('\nFull error:', error);
    
    if (error.message.includes('API key')) {
      console.log('\n📝 Get a new API key from:');
      console.log('🔗 https://aistudio.google.com/app/apikey');
    }
  }
}

testNewAPI();
