const fs = require('fs').promises;
const path = require('path');
const axios = require('axios');
require('dotenv').config();

const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

async function testGroq() {
    console.log('Testing Groq API...');
    console.log('API Key:', GROQ_API_KEY ? 'Present' : 'Missing');
    
    // List models
    console.log('\n--- Listing Available Models ---');
    try {
        const res = await axios.get('https://api.groq.com/openai/v1/models', {
            headers: { 'Authorization': `Bearer ${GROQ_API_KEY}` }
        });
        const models = res.data.data.map(m => m.id);
        console.log('Models found:', models.join(', '));
        
        const visionModels = models.filter(m => m.toLowerCase().includes('vision') || m.toLowerCase().includes('llava'));
        console.log('Potential Vision Models:', visionModels.join(', '));
    } catch (err) {
        console.error('Error listing models:', err.response?.data?.error?.message || err.message);
    }

    // Testing with the new Llama 4 model (Text)
    const testModel = 'meta-llama/llama-4-scout-17b-16e-instruct'; 
    console.log(`\n--- Testing ${testModel} (Text) ---`);
    try {
        const res = await axios.post(GROQ_API_URL, {
            model: testModel,
            messages: [{ role: 'user', content: 'Say hello' }]
        }, {
            headers: { 'Authorization': `Bearer ${GROQ_API_KEY}` }
        });
        console.log('Success:', res.data.choices[0].message.content);
    } catch (err) {
        console.error(`Error (${testModel} Text):`, err.response?.data?.error?.message || err.message);
    }

    // Testing Vision
    console.log(`\n--- Testing ${testModel} (Vision) ---`);
    try {
        const imagePath = path.join(__dirname, '../uploads/bc47dbe14542e4583ed9a4d9ff99938d');
        const imageBuffer = await fs.readFile(imagePath);
        const imageBase64 = imageBuffer.toString('base64');
        
        const res = await axios.post(GROQ_API_URL, {
            model: testModel,
            messages: [
                {
                    role: 'user',
                    content: [
                        { type: 'text', text: 'What is in this image?' },
                        { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${imageBase64}` } }
                    ]
                }
            ]
        }, {
            headers: { 'Authorization': `Bearer ${GROQ_API_KEY}` }
        });
        console.log('Success:', res.data.choices[0].message.content);
    } catch (err) {
        console.error(`Error (${testModel} Vision):`, err.response?.data?.error?.message || err.message);
    }
}

testGroq();
