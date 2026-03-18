const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs').promises;
const ClimateData = require('../models/ClimateData');
const WeeklySummary = require('../models/WeeklySummary');
const { updateDailyClimate } = require('../services/weatherService');

const DB_PATH = path.join(__dirname, '../data/db.json');

const getLocalDB = async () => {
    try {
        const data = await fs.readFile(DB_PATH, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return { climate: [], weekly: {} };
    }
};

// GET /api/climate/current - Get latest daily stats
router.get('/current', async (req, res) => {
    try {
        if (mongoose.connection.readyState === 1) {
            let data = await ClimateData.findOne().sort({ date: -1 });
            if (!data) {
                data = await updateDailyClimate();
            }
            return res.json(data);
        } else {
            const db = await getLocalDB();
            let data = db.climate[db.climate.length - 1];
            if (!data) {
                data = await updateDailyClimate();
            }
            return res.json(data);
        }
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch current climate data' });
    }
});

// GET /api/climate/weekly - Get latest weekly summary
router.get('/weekly', async (req, res) => {
    try {
        if (mongoose.connection.readyState === 1) {
            const summary = await WeeklySummary.findOne().sort({ timestamp: -1 });
            return res.json(summary);
        } else {
            const db = await getLocalDB();
            const location = 'Coimbatore';
            return res.json(db.weekly[location] || null);
        }
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch weekly summary' });
    }
});

// POST /api/climate/sync - Manually trigger sync (for testing)
router.post('/sync', async (req, res) => {
    try {
        const location = req.body.location || 'Coimbatore';
        const data = await updateDailyClimate(location);
        res.json({ message: 'Sync successful', data });
    } catch (err) {
        res.status(500).json({ error: 'Sync failed' });
    }
});

module.exports = router;
