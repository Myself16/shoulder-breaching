const mongoose = require('mongoose');

const LogSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    timestamp: { type: Date, default: Date.now },
    eventType: {
        type: String,
        required: true,
        enum: ['shoulder_surfing', 'proximity_violation', 'tilt_anomaly', 'hesitation_alert', 'panic_trigger', 'auth_success']
    },
    riskScore: { type: Number, required: true },
    details: { type: String },
    metadata: {
        faceCount: Number,
        proximity: String,
        deviceTilt: Number,
        isMobile: Boolean,
        location: {
            lat: Number,
            lng: Number
        }
    },
    privacyLayerReached: { type: Number, enum: [1, 2, 3], default: 1 }
});

module.exports = mongoose.model('Log', LogSchema);
