// src/routes/approvalRoutes.js
const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middlewares/auth');
const { approveByRH, validateByDirector, rejectLeave } = require('../controllers/approvalController');

router.use(protect);

router.put('/:id/approve-rh', restrictTo('admin', 'rh'), approveByRH);
router.put('/:id/validate', restrictTo('admin', 'directeur'), validateByDirector);
router.put('/:id/reject', restrictTo('admin', 'rh', 'directeur'), rejectLeave);

module.exports = router;