// src/routes/dashboardRoutes.js
const express = require('express');
const router = express.Router();
// ✅ Utiliser 'middlewares' avec 's' (le nom de votre dossier)
const { protect } = require('../middlewares/auth');  // ← CORRECTION ICI
const { getStats, getRecentActivities } = require('../controllers/dashboardController');

router.use(protect);
router.get('/stats', getStats);
router.get('/activities', getRecentActivities);

module.exports = router;