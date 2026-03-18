const mongoose = require('mongoose');
require('dotenv').config();
const ClimateData = require('./models/ClimateData');
const WeeklySummary = require('./models/WeeklySummary');

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB...');

        // Clear existing data
        await ClimateData.deleteMany({});
        await WeeklySummary.deleteMany({});

        const location = 'Coimbatore';
        const now = new Date();
        const records = [];

        // Generate 10 days of data
        for (let i = 0; i < 10; i++) {
            const date = new Date();
            date.setDate(now.getDate() - i);
            records.push({
                location,
                date,
                temperature: 28 + Math.random() * 5,
                humidity: 65 + Math.random() * 15,
                rainfall: i % 3 === 0 ? Math.random() * 5 : 0,
                wind_speed: 12 + Math.random() * 8,
                uv_index: 6 + Math.random() * 3
            });
        }

        await ClimateData.insertMany(records);
        console.log('Seeded ClimateData.');

        // Generate a weekly summary
        const avgTemp = records.reduce((s, r) => s + r.temperature, 0) / 10;
        const avgHum = records.reduce((s, r) => s + r.humidity, 0) / 10;
        const totalRain = records.reduce((s, r) => s + r.rainfall, 0);

        await new WeeklySummary({
            location,
            week_start_date: records[9].date,
            average_temperature: avgTemp,
            average_humidity: avgHum,
            total_rainfall: totalRain,
            average_wind_speed: 15,
            disease_risk_level: 'Moderate'
        }).save();

        console.log('Seeded WeeklySummary.');
        process.exit(0);
    } catch (err) {
        console.error('Seeding failed:', err);
        process.exit(1);
    }
};

seedData();
