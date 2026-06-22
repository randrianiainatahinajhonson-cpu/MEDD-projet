// backend/src/routes/leaveRoutes.js
const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middlewares/auth');
const {
  getLeaveRequests,
  getLeaveRequestById,
  createLeaveRequest,
  updateLeaveRequest,
  deleteLeaveRequest,
  getLeaveStats
} = require('../controllers/leaveController');

// Toutes les routes sont protégées
router.use(protect);

// Routes GET (tous les utilisateurs authentifiés peuvent voir)
router.get('/', getLeaveRequests);
router.get('/stats', getLeaveStats);
router.get('/:id', getLeaveRequestById);

// Routes POST (création)
router.post('/', restrictTo('admin', 'rh', 'employee'), createLeaveRequest);

// Routes PUT et DELETE (restreintes)
router.put('/:id', restrictTo('admin', 'rh', 'directeur'), updateLeaveRequest);
router.delete('/:id', restrictTo('admin', 'rh'), deleteLeaveRequest);

module.exports = router;