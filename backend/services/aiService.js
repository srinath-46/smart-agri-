/**
 * aiService.js
 * Coordinates between image detection and advisory generation.
 */

const fs = require('fs').promises;
const path = require('path');
const axios = require('axios');
require('dotenv').config();

const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

const detectDisease = async (imagePath, language = 'en') => {
    try {
        // Read and encode image to base64
        const imageBuffer = await fs.readFile(imagePath);
        const imageBase64 = imageBuffer.toString('base64');
        const imageMime = 'image/jpeg'; // adjust based on file type

        const languageNames = {
            en: 'English',
            ta: 'Tamil',
            hi: 'Hindi',
            te: 'Telugu',
            kn: 'Kannada'
        };

        const targetLang = languageNames[language] || 'English';

        const systemPrompt = `You are an expert plant pathologist with 20+ years experience in crop disease diagnosis.
Analyze the plant leaf/fruit image and provide EXACTLY this JSON response format. 
IMPORTANT: All text fields ("disease", "explanation", "treatment", "prevention") MUST be in ${targetLang}.

{
  "cropName": "Tomato",
  "disease": "Early Blight", 
  "confidence": 0.92,
  "explanation": "Detailed cause, symptoms, life cycle (2-3 sentences)",
  "treatment": "Specific chemical + cultural practices",
  "prevention": "3 key prevention strategies"
}

Rules:
1. ONLY common crop diseases (Tomato, Potato, Rice, Corn, Wheat, Soybean)
2. Confidence: 0.7-1.0 based on visual certainty
3. Treatment: Include specific fungicide names + timing
4. If healthy: {"disease": "Healthy", "confidence": 1.0, ...}
5. NO extra text, ONLY valid JSON`;

        const response = await axios.post(GROQ_API_URL, {
            model: 'meta-llama/llama-4-scout-17b-16e-instruct', // New multimodal model
            messages: [
                {
                    role: 'system',
                    content: systemPrompt
                },
                {
                    role: 'user',
                    content: [
                        {
                            type: 'text',
                            text: 'Analyze this plant image for diseases:'
                        },
                        {
                            type: 'image_url', 
                            image_url: {
                                url: `data:${imageMime};base64,${imageBase64}`
                            }
                        }
                    ]
                }
            ],
            max_tokens: 500,
            temperature: 0.1
        }, {
            headers: {
                'Authorization': `Bearer ${GROQ_API_KEY}`,
                'Content-Type': 'application/json'
            }
        });

        const content = response.data.choices[0].message.content;
        
        // Parse JSON from response (handling potential markdown wrapping)
        let jsonStr = content;
        if (content.includes('```')) {
            const match = content.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
            if (match) jsonStr = match[1];
        } else {
            const start = content.indexOf('{');
            const end = content.lastIndexOf('}');
            if (start !== -1 && end !== -1 && end > start) {
                jsonStr = content.substring(start, end + 1);
            }
        }
        
        let result;
        try {
            result = JSON.parse(jsonStr);
        } catch (parseError) {
            throw new Error(`Invalid JSON from Groq format: ${content}`);
        }
        
        return {
            ...result,
            imagePath: imagePath.split('/').pop() // filename
        };

    } catch (error) {
        console.error('Groq API Error:', error.response?.data || error.message);
        // Fallback to mock on API failure
        return {
            cropName: "Tomato",
            disease: "Network Error - Using Mock Data", 
            confidence: 0.5,
            explanation: "Groq API temporarily unavailable. Please try again.",
            treatment: "Check your GROQ_API_KEY in .env",
            prevention: "Verify internet connection"
        };
    }
};

// Enhanced advisory with Groq text analysis
const getAdvisory = async (crop, disease, language = 'en') => {
    try {
        const languageNames = {
            en: 'English',
            ta: 'Tamil',
            hi: 'Hindi',
            te: 'Telugu',
            kn: 'Kannada'
        };
        const targetLang = languageNames[language] || 'English';

        const response = await axios.post(GROQ_API_URL, {
            model: 'llama-3.3-70b-versatile',
            messages: [
                {
                    role: 'system',
                    content: `You are a precision agriculture expert. Given crop "${crop}" with "${disease}" diagnosis, provide:
1. 3-day treatment timeline
2. Expected recovery rate  
3. Cost-effective alternatives
4. Local weather considerations
Respond in ${targetLang}, bullet points, max 200 words.`
                },
                {
                    role: 'user', 
                    content: `Crop: ${crop}, Disease: ${disease}`
                }
            ],
            max_tokens: 300,
            temperature: 0.3
        }, {
            headers: {
                'Authorization': `Bearer ${GROQ_API_KEY}`,
                'Content-Type': 'application/json'
            }
        });

        return response.data.choices[0].message.content;
    } catch (error) {
        return 'Advisory temporarily unavailable. Basic treatment: Apply copper fungicide immediately and improve airflow.';
    }
};

// AI-powered realistic weather generation for location
const generateAIWeather = async (location = 'Coimbatore') => {
    try {
        const response = await axios.post(GROQ_API_URL, {
            model: 'llama-3.3-70b-versatile',
            messages: [
                {
                    role: 'system',
                    content: `You are a weather forecasting AI. Generate REALISTIC current weather data for ${location}, India for precision agriculture.
Return ONLY valid JSON in this exact format (use realistic values for tropical climate):
{
  "location": "${location}",
  "date": "2024-10-05T12:00:00Z",
  "temperature": 32.5,
  "humidity": 68,
  "rainfall": 0.0,
  "wind_speed": 12.3,
  "uv_index": 7
}
Use current approximate time, realistic tropical values (temp 25-35°C, humidity 50-90%, etc.). ISO date. Numbers with 1 decimal.`
                },
                {
                    role: 'user',
                    content: `Generate current weather for ${location}`
                }
            ],
            max_tokens: 200,
            temperature: 0.4
        }, {
            headers: {
                'Authorization': `Bearer ${GROQ_API_KEY}`,
                'Content-Type': 'application/json'
            }
        });

        const content = response.data.choices[0].message.content;
        let jsonStr = content;
        if (content.includes('```')) {
            const match = content.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
            if (match) jsonStr = match[1];
        }
        const weather = JSON.parse(jsonStr);
        weather.date = new Date().toISOString(); // Ensure fresh timestamp
        return weather;
    } catch (error) {
        console.error('AI Weather Generation Error:', error.response?.data || error.message);
        // Fallback to enhanced mock
        return {
            location,
            date: new Date().toISOString(),
            temperature: 28 + Math.random() * 6,
            humidity: 60 + Math.random() * 20,
            rainfall: Math.random() < 0.3 ? Math.random() * 10 : 0,
            wind_speed: 10 + Math.random() * 15,
            uv_index: 5 + Math.random() * 5
        };
    }
};

module.exports = { detectDisease, getAdvisory, generateAIWeather };
