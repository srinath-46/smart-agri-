const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Request Logger
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// 1. API Sub-Router
const scanRoutes = require('./routes/scan');
const climateRoutes = require('./routes/climate');
const apiRouter = express.Router();

apiRouter.use(scanRoutes);
apiRouter.use('/climate', climateRoutes);

// Test API error route
apiRouter.get('/test-error', (req, res, next) => {
    next(new Error('Test API error'));
});

// Explicit API 404 handler
apiRouter.use((req, res) => {
    res.status(404).json({ error: 'API endpoint not found' });
});

app.use('/api', apiRouter);

// 2. Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend/out'), {
    extensions: ['html']
}));

// 3. Serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 5. Catch-all route for frontend (SPAs)
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/out/index.html'));
});

// 6. Global Error Handler
app.use((err, req, res, next) => {
    console.error('Unhandled Error:', err);
    
    // Check if the request was for an API
    if (req.originalUrl.startsWith('/api')) {
        return res.status(500).json({ 
            error: 'Internal server error',
            message: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
    
    // For other requests, fallback to a basic error response or the 404 page
    res.status(500).sendFile(path.join(__dirname, '../frontend/out/404.html'), (fileErr) => {
        if (fileErr) res.send('Internal server error');
    });
});

// Database connection
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('MongoDB connection error:', err.message);
        console.log('Running server without MongoDB (Persistence will be limited)');
    }
};
connectDB();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API documentation: http://localhost:${PORT}/api/docs (simulated)`);
    console.log(`Serving static files from: ${path.join(__dirname, '../frontend/out')}`);
});
