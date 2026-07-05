// backend/src/controllers/employeeController.js
const { Employee, User, LeaveBalance, sequelize } = require('../models');
const employeeService = require('../services/employeeService');
const excelService = require('../services/excelService');
const logger = require('../config/logger');
const {
  sendSuccess,
  sendError,
  sendNotFound,
  getPagination,
  buildPagination,
  formatSequelizeError
} = require('../utils/apiResponse');

// CREATE
const createEmployee = async (req, res) => {
  try {
    const {
      im,
      full_name,
      gender,
      corps,
      categorie,
      grade,
      fonction,
      direction,
      indice,
      date_entree,
      email,
      phone,
      status
    } = req.body;

    if (!im || !im.trim()) {
      return res.status(400).json({ success: false, message: 'Le matricule IM est obligatoire' });
    }
    if (!full_name || !full_name.trim()) {
      return res.status(400).json({ success: false, message: 'Le nom complet est obligatoire' });
    }
    if (!date_entree) {
      return res.status(400).json({ success: false, message: 'La date d\'entrée est obligatoire' });
    }

    const employee = await Employee.create({
      im: im.trim(),
      full_name: full_name.trim(),
      gender: gender || null,
      corps: corps || null,
      categorie: categorie || null,
      grade: grade || null,
      fonction: fonction || null,
      direction: direction || null,
      indice: indice || null,
      date_entree,
      email: email || null,
      phone: phone || null,
      status: status || 'active'
    });

    // Créer solde de congé
    try {
      await LeaveBalance.create({
        employee_id: employee.id,
        year: new Date().getFullYear()
      });
    } catch (leaveErr) {
      logger.warn(`LeaveBalance non créé: ${leaveErr.message}`);
    }

    return sendSuccess(res, employee, { statusCode: 201 });
  } catch (error) {
    const message = formatSequelizeError(error);
    const statusCode = error.name === 'SequelizeUniqueConstraintError' || error.name === 'SequelizeValidationError' ? 400 : 500;
    return sendError(res, error, { logLabel: 'Create employee error:', message, statusCode });
  }
};

// GET ALL with pagination
const getEmployees = async (req, res) => {
  try {
    const { page, limit, offset } = getPagination(req.query, { defaultLimit: 10, maxLimit: 100 });
    const search = (req.query.search || '').trim();

    const { count, rows } = await employeeService.findAll({ page, limit, offset, search });

    return sendSuccess(res, rows, { pagination: buildPagination(count, page, limit) });
  } catch (error) {
    return sendError(res, error, { logLabel: 'Get employees error:' });
  }
};

// GET BY ID
const getEmployeeById = async (req, res) => {
  try {
    const employee = await employeeService.findById(req.params.id);
    return sendSuccess(res, employee);
  } catch (error) {
    if (error.message === 'EMPLOYEE_NOT_FOUND') {
      return sendNotFound(res, 'Employé non trouvé');
    }
    return sendError(res, error);
  }
};

// SEARCH
const searchEmployees = async (req, res) => {
  try {
    const query = (req.query.q || req.query.search || '').trim();
    if (!query || query.length < 2) {
      return sendSuccess(res, []);
    }
    const employees = await employeeService.search(query);
    return sendSuccess(res, employees);
  } catch (error) {
    return sendError(res, error, { logLabel: 'Search employees error:' });
  }
};

// UPDATE
const updateEmployee = async (req, res) => {
  try {
    const employee = await employeeService.update(req.params.id, req.body);
    return sendSuccess(res, employee);
  } catch (error) {
    if (error.message === 'EMPLOYEE_NOT_FOUND') {
      return sendNotFound(res, 'Employé non trouvé');
    }
    const message = formatSequelizeError(error);
    const statusCode = error.name === 'SequelizeUniqueConstraintError' ? 400 : 500;
    return sendError(res, error, { message, statusCode });
  }
};

// DELETE (soft)
const deleteEmployee = async (req, res) => {
  try {
    await employeeService.delete(req.params.id);
    return sendSuccess(res, undefined, { message: 'Employé supprimé' });
  } catch (error) {
    if (error.message === 'EMPLOYEE_NOT_FOUND') {
      return sendNotFound(res, 'Employé non trouvé');
    }
    return sendError(res, error);
  }
};

// IMPORT EXCEL
const importEmployees = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Aucun fichier fourni' });
    }
    const result = await excelService.importEmployees(req.file.path);
    return sendSuccess(res, undefined, {
      message: `${result.created} employés créés, ${result.updated} mis à jour, ${result.errors.length} erreurs`,
      extra: { details: result }
    });
  } catch (error) {
    return sendError(res, error, { logLabel: 'Import error:' });
  }
};

// EXPORT EXCEL
const exportEmployees = async (req, res) => {
  try {
    const employees = await employeeService.findAll({ limit: 10000 });
    const buffer = await excelService.exportEmployees(employees.rows);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=employes.xlsx');
    res.send(buffer);
  } catch (error) {
    return sendError(res, error, { logLabel: 'Export error:' });
  }
};

module.exports = {
  createEmployee,
  getEmployees,
  getEmployeeById,
  searchEmployees,
  updateEmployee,
  deleteEmployee,
  importEmployees,
  exportEmployees
};
