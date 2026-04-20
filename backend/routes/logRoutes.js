const express = require('express');
const { createLog, getLogs, getStats } = require('../controllers/logController');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

router.post('/', createLog); // Allow anonymous logging of security incidents (with userId optional)
router.get('/', protect, authorize('admin'), getLogs);
router.get('/stats', protect, authorize('admin'), getStats);

module.exports = router;
