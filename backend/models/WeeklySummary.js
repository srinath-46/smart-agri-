const mongoose = require('mongoose');

const WeeklySummarySchema = new mongoose.Schema({
    location: { type: String, required: true },
    week_start_date: { type: Date, required: true },
    average_temperature: { type: Number, required: true },
    average_humidity: { type: Number, required: true },
    total_rainfall: { type: Number, required: true },
    average_wind_speed: { type: Number, required: true },
    disease_risk_level: { type: String, enum: ['Low', 'Moderate', 'High'], default: 'Low' },
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('WeeklySummary', WeeklySummarySchema);
