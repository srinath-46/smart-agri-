const mongoose = require('mongoose');
const cloudinary = require('cloudinary').v2;
const axios = require('axios');
require('dotenv').config();

async function runDiagnostics() {
    console.log('--- System Diagnostic Report ---');
    
    // 1. Check MongoDB
    console.log('\n[1/3] Checking MongoDB Connectivity...');
    try {
        await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
        console.log('✅ MongoDB: Connected successfully.');
        await mongoose.disconnect();
    } catch (err) {
        console.error('❌ MongoDB: Connection failed.');
        console.error('   Reason:', err.message);
    }

    // 2. Check Cloudinary
    console.log('\n[2/3] Checking Cloudinary Configuration...');
    const isCloudinaryDummy = process.env.CLOUDINARY_CLOUD_NAME === 'dummy';
    if (isCloudinaryDummy) {
        console.log('⚠️  Cloudinary: Using DUMMY mode (Falling back to mock images).');
    } else {
        cloudinary.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET
        });
        try {
            // Upload a tiny test image (1x1 pixel)
            const result = await cloudinary.api.ping();
            console.log('✅ Cloudinary: API is responsive.');
        } catch (err) {
            console.error('❌ Cloudinary: Configuration error.');
            console.error('   Reason:', err.message);
        }
    }

    // 3. Check Local API
    console.log('\n[3/3] Checking Local Server Status...');
    try {
        const response = await axios.get('http://localhost:5000/');
        console.log('✅ API Server: Running on port 5000.');
    } catch (err) {
        console.error('❌ API Server: Not responding on http://localhost:5000/.');
        console.log('   (Did you run "node index.js"?)');
    }

    console.log('\n--- Diagnostics Complete ---');
    process.exit(0);
}

runDiagnostics();
