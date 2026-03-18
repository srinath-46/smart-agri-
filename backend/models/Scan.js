const mongoose = require('mongoose');

const ScanSchema = new mongoose.Schema({
    imageUrl: { type: String, required: true },
    cropName: { type: String, required: true },
    disease: { type: String, required: true },
    confidence: { type: Number, required: true },
    explanation: { type: String },
    treatment: { type: String },
    prevention: { type: String },
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Scan', ScanSchema);
