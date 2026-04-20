const Log = require('../models/Log');

exports.createLog = async (req, res) => {
    try {
        const log = await Log.create({
            ...req.body,
            userId: req.user ? req.user.id : null
        });
        res.status(201).json(log);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.getLogs = async (req, res) => {
    try {
        const logs = await Log.find().sort({ timestamp: -1 }).limit(100);
        res.json(logs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getStats = async (req, res) => {
    try {
        const stats = await Log.aggregate([
            {
                $group: {
                    _id: "$eventType",
                    count: { $sum: 1 },
                    avgRisk: { $avg: "$riskScore" }
                }
            }
        ]);
        res.json(stats);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
