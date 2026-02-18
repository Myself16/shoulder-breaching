const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const Log = require('./models/Log');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/blurpay');
        console.log('MongoDB Connected');
    } catch (err) {
        console.error('MongoDB Connection Error: (App will continue without DB logging)', err.message);
    }
};
connectDB();

// Routes
app.get('/', (req, res) => {
    res.send('BlurPay Security Backend Running');
});

// Log a security event
app.post('/api/logs', async (req, res) => {
    try {
        const { eventType, riskScore, details, location, isPanic } = req.body;
        const newLog = new Log({
            eventType,
            riskScore,
            details,
            location: location || {},
            isPanic: isPanic || false
        });
        await newLog.save();
        res.status(201).json(newLog);
    } catch (err) {
        // If DB is down, just ignore or log to console
        console.error('Error saving log:', err.message);
        res.status(200).json({ status: 'ok', warning: 'log_not_saved' });
    }
});

// Get all logs
app.get('/api/logs', async (req, res) => {
    try {
        const logs = await Log.find().sort({ timestamp: -1 }).limit(50);
        res.json(logs);
    } catch (err) {
        res.json([]); // Return empty array if DB fails
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
