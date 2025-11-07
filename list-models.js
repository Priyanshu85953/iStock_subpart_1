import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = 'AIzaSyCXd78-jI136LDxZa09rPSiOa_7S3Bj_ew';
const genAI = new GoogleGenerativeAI(API_KEY);

async function listModels() {
  try {
    console.log('🔍 Checking which models are available with your API key...\n');
    
    const models = await genAI.listModels();
    
    console.log(`✅ Found ${models.length} available models:\n`);
    
    models.forEach((model, index) => {
      console.log(`${index + 1}. ${model.name}`);
      console.log(`   Display Name: ${model.displayName}`);
      console.log(`   Description: ${model.description}`);
      console.log(`   Supported methods: ${model.supportedGenerationMethods?.join(', ')}`);
      console.log('');
    });
    
    // Test each model
    console.log('\n🧪 Testing models with generateContent...\n');
    
    for (const modelInfo of models) {
      if (modelInfo.supportedGenerationMethods?.includes('generateContent')) {
        try {
          console.log(`Testing: ${modelInfo.name}...`);
          const model = genAI.getGenerativeModel({ model: modelInfo.name.replace('models/', '') });
          const result = await model.generateContent('Say hello in one word');
          const response = await result.response;
          console.log(`✅ ${modelInfo.name} works! Response: ${response.text()}\n`);
        } catch (error) {
          console.log(`❌ ${modelInfo.name} failed: ${error.message}\n`);
        }
      }
    }
    
  } catch (error) {
    console.error('❌ Error listing models:', error.message);
    console.error('\nFull error:', error);
  }
}

listModels();
