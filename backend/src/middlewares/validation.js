// src/middleware/validation.js
const { body, param, validationResult } = require('express-validator');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

const validateEmployee = [
  body('im').notEmpty().withMessage('IM obligatoire'),
  body('full_name').notEmpty().withMessage('Nom complet obligatoire'),
  body('date_entree').isISO8601().withMessage('Date invalide'),
  validate
];

const validateLeaveRequest = [
  body('employee_id').isInt().withMessage('ID employé requis'),
  body('start_date').isISO8601().withMessage('Date début invalide'),
  body('end_date').isISO8601().withMessage('Date fin invalide'),
  body('leave_type').isIn(['annual', 'sick', 'maternity', 'paternity', 'unpaid', 'special']),
  validate
];

module.exports = { validate, validateEmployee, validateLeaveRequest };