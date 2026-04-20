const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const logRoutes = require('./routes/logRoutes');

dotenv.config();

const app = express();

// Security Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/logs', logRoutes);

app.get('/', (req, res) => res.send('ShoulderSurf Sentinel API Running'));

const PORT = process.env.PORT || 5000;

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/sentinel')
    .then(() => console.log('Sentinel DB Connected'))
    .catch(err => {
        console.error('DB Error (Continuing without DB):', err.message);
    });

app.listen(PORT, () => console.log(`Sentinel Backend on port ${PORT}`));
