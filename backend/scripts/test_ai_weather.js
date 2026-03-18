const { updateDailyClimate } = require('../services/weatherService');

async function testAIWeather() {
  console.log('Testing AI-powered weather update...');
  try {
    const data = await updateDailyClimate('Coimbatore');
    console.log('AI Weather Data:', JSON.stringify(data, null, 2));
    console.log('✅ Test successful - AI climate update working!');
  } catch (err) {
    console.error('❌ Test failed:', err.message);
  }
}

testAIWeather();
