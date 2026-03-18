const { detectDisease, getAdvisory } = require('../services/aiService');
const path = require('path');

async function testIntegration() {
    console.log('--- aiService Integration Test ---');

    // 1. Test detectDisease
    console.log('\n[1/2] Testing detectDisease (Vision)...');
    try {
        const imagePath = path.join(__dirname, '../uploads/bc47dbe14542e4583ed9a4d9ff99938d');
        const result = await detectDisease(imagePath);
        console.log('Detection Successful!');
        console.log('Crop:', result.cropName);
        console.log('Disease:', result.disease);
        console.log('Confidence:', result.confidence);
    } catch (err) {
        console.error('Detection Failed:', err.message);
    }

    // 2. Test getAdvisory
    console.log('\n[2/2] Testing getAdvisory (Text)...');
    try {
        const advisory = await getAdvisory('Tomato', 'Early Blight');
        console.log('Advisory Successful!');
        console.log('Content snippet:', advisory.substring(0, 100) + '...');
    } catch (err) {
        console.error('Advisory Failed:', err.message);
    }

    console.log('\n--- Test Complete ---');
}

testIntegration();
