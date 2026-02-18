const mongoose = require('mongoose');

const LogSchema = new mongoose.Schema({
    timestamp: {
        type: Date,
        default: Date.now,
    },
    eventType: {
        type: String,
        required: true,
        enum: ['shoulder_surfing_detected', 'app_opened', 'secure_mode_active', 'duress_alert', 'transaction_success', 'transaction_attempt'],
    },
    riskScore: {
        type: Number,
        required: false,
    },
    details: {
        type: String,
        required: false,
    },
    location: {
        lat: Number,
        lng: Number
    },
    isPanic: {
        type: Boolean,
        default: false
    }
});

module.exports = mongoose.model('Log', LogSchema);
