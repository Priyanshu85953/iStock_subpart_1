import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = 'AIzaSyBkWj_P0gbF_Rn7agGKhYZ5WVr_03zV3pA';

async function testAPIKey() {
  console.log('🔑 Testing API Key...\n');
  console.log('API Key:', API_KEY.substring(0, 20) + '...\n');

  const genAI = new GoogleGenerativeAI(API_KEY);

  const modelsToTry = [
    'gemini-1.5-flash',
    'gemini-1.5-pro',
    'gemini-pro',
    'gemini-1.5-flash-latest'
  ];

  for (const modelName of modelsToTry) {
    try {
      console.log(`Testing model: ${modelName}...`);
      const model = genAI.getGenerativeModel({ model: modelName });
      
      const result = await model.generateContent('Say hello in one word');
      const response = await result.response;
      const text = response.text();
      
      console.log(`✅ SUCCESS! Model "${modelName}" works!`);
      console.log(`Response: "${text}"\n`);
      
      // If we found a working model, test with stock query
      console.log('🧪 Testing with stock analysis query...\n');
      
      const stockQuery = `Generate JavaScript code that filters an array called 'data' to find records where Open price is between 520 and 550. Return only the code in this format:

const result = data.filter(row => {
  const open = parseFloat(row.Open);
  return open >= 520 && open <= 550;
});
const summary = \`Found \${result.length} records\`;
({ summary, data: result });`;

      const stockResult = await model.generateContent(stockQuery);
      const stockResponse = await stockResult.response;
      console.log('📥 Gemini Generated Code:');
      console.log(stockResponse.text());
      
      console.log('\n✅✅✅ YOUR API KEY WORKS! ✅✅✅');
      console.log(`Working model: ${modelName}`);
      return modelName;
      
    } catch (error) {
      console.log(`❌ FAILED with ${modelName}`);
      console.log(`Error: ${error.message}\n`);
    }
  }

  console.log('\n❌ None of the models worked with this API key.');
  console.log('\n📝 You need to get a NEW API key from:');
  console.log('🔗 https://aistudio.google.com/app/apikey\n');
}

testAPIKey();
