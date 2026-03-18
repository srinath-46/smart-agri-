const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const Scan = require('../models/Scan');
const fs = require('fs');
const path = require('path');
const { detectDisease } = require('../services/aiService');

const DB_PATH = path.join(__dirname, '../data/scans.json');

const getLocalScans = () => {
    try {
        if (!fs.existsSync(DB_PATH)) return [];
        const data = fs.readFileSync(DB_PATH, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
};

const saveLocalScan = (scan) => {
    const scans = getLocalScans();
    scans.unshift(scan);
    if (scans.length > 50) scans.pop(); // Keep last 50
    fs.writeFileSync(DB_PATH, JSON.stringify(scans, null, 2));
};

// Cloudinary Configuration
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

const upload = multer({ dest: 'uploads/' });

// POST /api/scan - Upload image and detect disease
router.post('/scan', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No image uploaded' });
        }

        // Basic Validation
        const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];
        if (!allowedMimeTypes.includes(req.file.mimetype)) {
            return res.status(400).json({ error: 'Invalid file type. Only JPEG, PNG and WEBP are allowed.' });
        }

        // 1. AI Detection - Use local file directly (Groq Vision handles base64)
        const language = req.body.language || req.query.lang || 'en';
        const analysis = await detectDisease(req.file.path, language);
        
        // 2. Optional: Cloudinary upload AFTER analysis (for storage)
        let imageUrl = `/uploads/${req.file.filename}`; // Default web-accessible local path
        if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_CLOUD_NAME !== 'dummy') {
            try {
                const result = await cloudinary.uploader.upload(req.file.path);
                imageUrl = result.secure_url;
                
                // Cleanup temp file after successful cloud upload
                fs.unlink(req.file.path, (err) => {
                    if (err) console.error('Failed to delete temp file:', err);
                });
            } catch (cloudErr) {
                console.error('Cloudinary upload failed, falling back to local:', cloudErr.message);
                // Keep imageUrl as the local path
            }
        }

        // 5. Prepare record
        const scanData = {
            imageUrl,
            imagePath: req.file.filename,  // local filename
            cropName: analysis.cropName,
            disease: analysis.disease,
            confidence: analysis.confidence,
            explanation: analysis.explanation,
            treatment: analysis.treatment,
            prevention: analysis.prevention
        };

        // Return response
        if (mongoose.connection.readyState === 1) {
            const newScan = new Scan(scanData);
            await newScan.save();
            return res.json(newScan);
        } else {
            console.warn('MongoDB not connected. Using JSON fallback for history.');
            const fallbackScan = {
                ...scanData,
                timestamp: new Date().toISOString(),
                _id: 'temp_' + Date.now()
            };
            saveLocalScan(fallbackScan);
            return res.json(fallbackScan);
        }
    } catch (error) {
        console.error('Scan error:', error);
        // Ensure cleanup on error
        if (req.file) {
            fs.unlink(req.file.path, () => {});
        }
        res.status(500).json({ error: 'Internal server error during scan' });
    }
});

// GET /api/history - Get all past scans
router.get('/history', async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            console.warn('MongoDB not connected. Returning JSON fallback history.');
            return res.json(getLocalScans());
        }
        const history = await Scan.find().sort({ timestamp: -1 });
        res.json(history);
    } catch (error) {
        console.error('History fetch error:', error);
        res.status(500).json({ error: 'Failed to fetch history' });
    }
});

module.exports = router;
