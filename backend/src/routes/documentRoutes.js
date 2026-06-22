// backend/src/routes/documentRoutes.js
const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middlewares/auth');
const {
  generateDocument,
  getDocuments,
  getDocumentById,
  deleteDocument
} = require('../controllers/documentController');

router.use(protect);

router.post('/generate', restrictTo('admin', 'rh'), generateDocument);
router.get('/', restrictTo('admin', 'rh'), getDocuments);
router.get('/:id', restrictTo('admin', 'rh'), getDocumentById);
router.delete('/:id', restrictTo('admin'), deleteDocument);

module.exports = router;