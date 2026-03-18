const fs = require('fs').promises;
const path = require('path');
const cron = require('node-cron');
const mongoose = require('mongoose');
const ClimateData = require('../models/ClimateData');
const WeeklySummary = require('../models/WeeklySummary');

const DB_PATH = path.join(__dirname, '../data/db.json');

const getLocalDB = async () => {
    try {
        const data = await fs.readFile(DB_PATH, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return { climate: [], weekly: {} };
    }
};

const saveLocalDB = async (db) => {
    await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2));
};

// Mock Weather API for demonstrative purposes
const fetchMockWeather = async (location) => {
    // Generates realistic variation around Coimbatore's climate
    return {
        location,
        date: new Date(),
        temperature: 28 + Math.random() * 6,
        humidity: 60 + Math.random() * 20,
        rainfall: Math.random() < 0.3 ? Math.random() * 10 : 0,
        wind_speed: 10 + Math.random() * 15,
        uv_index: 5 + Math.random() * 5
    };
};

const updateDailyClimate = async (location = 'Coimbatore') => {
    try {
        console.log(`[Weather] Updating daily climate for ${location}...`);
        const data = await fetchMockWeather(location);
        
        if (mongoose.connection.readyState === 1) {
            const newRecord = new ClimateData(data);
            await newRecord.save();
            await updateWeeklyStats(location);
            return newRecord;
        } else {
            console.log('[Weather] MongoDB disconnected, using JSON fallback');
            const db = await getLocalDB();
            db.climate.push(data);
            if (db.climate.length > 30) db.climate.shift(); // keep 30 days
            await saveLocalDB(db);
            await updateWeeklyStats(location);
            return data;
        }
    } catch (err) {
        console.error('[Weather] Failed to update daily climate:', err);
    }
};

const updateWeeklyStats = async (location) => {
    try {
        const last7Days = new Date();
        last7Days.setDate(last7Days.getDate() - 7);
        
        let data = [];
        if (mongoose.connection.readyState === 1) {
            data = await ClimateData.find({
                location,
                date: { $gte: last7Days }
            });
        } else {
            const db = await getLocalDB();
            data = db.climate.filter(d => new Date(d.date) >= last7Days);
        }
        
        if (data.length === 0) return;
        
        const count = data.length;
        const avgTemp = data.reduce((sum, d) => sum + d.temperature, 0) / count;
        const avgHum = data.reduce((sum, d) => sum + d.humidity, 0) / count;
        const totalRain = data.reduce((sum, d) => sum + d.rainfall, 0);
        const avgWind = data.reduce((sum, d) => sum + d.wind_speed, 0) / count;
        
        let risk = 'Low';
        if (avgHum > 80 || (avgTemp > 25 && totalRain > 5)) risk = 'Moderate';
        if (avgHum > 85 && avgTemp > 30) risk = 'High';
        
        const summary = {
            location,
            week_start_date: last7Days,
            average_temperature: avgTemp,
            average_humidity: avgHum,
            total_rainfall: totalRain,
            average_wind_speed: avgWind,
            disease_risk_level: risk,
            timestamp: new Date()
        };

        if (mongoose.connection.readyState === 1) {
            await WeeklySummary.findOneAndUpdate({ location }, summary, { upsert: true, new: true });
        } else {
            const db = await getLocalDB();
            db.weekly[location] = summary;
            await saveLocalDB(db);
        }
    } catch (err) {
        console.error('[Weather] Failed to calculate weekly stats:', err);
    }
};

// Schedule updates: Every day at midnight
cron.schedule('0 0 * * *', () => {
    updateDailyClimate();
});

module.exports = { updateDailyClimate, updateWeeklyStats };
