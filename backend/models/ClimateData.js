const mongoose = require('mongoose');

const ClimateDataSchema = new mongoose.Schema({
    location: { type: String, required: true },
    date: { type: Date, required: true, default: Date.now },
    temperature: { type: Number, required: true },
    humidity: { type: Number, required: true },
    rainfall: { type: Number, required: true },
    wind_speed: { type: Number, required: true },
    uv_index: { type: Number, required: true }
});

module.exports = mongoose.model('ClimateData', ClimateDataSchema);
