// src/routes/employeeRoutes.js
const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middlewares/auth');
const upload = require('../middlewares/upload');
const { validateEmployee } = require('../middlewares/validation');
const {
  createEmployee,
  getEmployees,
  getEmployeeById,
  searchEmployees,
  updateEmployee,
  deleteEmployee,
  importEmployees,
  exportEmployees
} = require('../controllers/employeeController');

router.use(protect);

router.get('/', restrictTo('admin', 'rh'), getEmployees);
router.get('/search', restrictTo('admin', 'rh'), searchEmployees);
router.get('/export', restrictTo('admin', 'rh'), exportEmployees);
router.get('/:id', restrictTo('admin', 'rh'), getEmployeeById);
router.post('/', restrictTo('admin', 'rh'), validateEmployee, createEmployee);
router.post('/import', restrictTo('admin', 'rh'), upload.single('file'), importEmployees);
router.put('/:id', restrictTo('admin', 'rh'), updateEmployee);
router.delete('/:id', restrictTo('admin'), deleteEmployee);

module.exports = router;