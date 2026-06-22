// src/routes/certificateRoutes.js
const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middlewares/auth');
const {
  generateCertificate,
  downloadCertificate,
  getCertificates,
  deleteCertificate
} = require('../controllers/certificateController');

router.use(protect);

router.get('/', restrictTo('admin', 'rh'), getCertificates);
router.post('/generate', restrictTo('admin', 'rh'), generateCertificate);
router.get('/download/:id', restrictTo('admin', 'rh'), downloadCertificate);
router.delete('/:id', restrictTo('admin'), deleteCertificate);

module.exports = router;