// src/utils/validators.js
const Joi = require('joi');

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(4).required()
});

const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('admin', 'rh', 'directeur', 'user').default('user')
});

const employeeSchema = Joi.object({
  im: Joi.string().max(20).required(),
  full_name: Joi.string().max(150).required(),
  corps: Joi.string().max(100).allow(null, ''),
  categorie: Joi.string().max(10).allow(null, ''),
  grade: Joi.string().max(100).allow(null, ''),
  fonction: Joi.string().max(100).allow(null, ''),
  direction: Joi.string().max(100).allow(null, ''),
  indice: Joi.string().max(10).allow(null, ''),
  date_entree: Joi.date().required()
});

const leaveRequestSchema = Joi.object({
  employee_id: Joi.number().integer().required(),
  leave_type: Joi.string().valid('annual', 'sick', 'maternity', 'paternity', 'unpaid', 'special').required(),
  start_date: Joi.date().required(),
  end_date: Joi.date().greater(Joi.ref('start_date')).required(),
  reason: Joi.string().allow(null, '')
});

module.exports = { loginSchema, registerSchema, employeeSchema, leaveRequestSchema };