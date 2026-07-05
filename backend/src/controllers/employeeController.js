// backend/src/controllers/employeeController.js
const { Employee, User, LeaveBalance, sequelize } = require('../models');
const employeeService = require('../services/employeeService');
const excelService = require('../services/excelService');
const logger = require('../config/logger');

const formatSequelizeError = (error) => {
  if (error.name === 'SequelizeUniqueConstraintError') {
    const field = error.errors?.[0]?.path || 'champ';
    return `La valeur existe déjà pour le champ "${field}".`;
  }
  if (error.name === 'SequelizeValidationError') {
    return error.errors.map(e => e.message).join(', ');
  }
  return error.message || 'Erreur inconnue';
};

// CREATE
const createEmployee = async (req, res) => {
  try {
    const { 
      im, 
      full_name, 
      gender, // ✅ Ajouté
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
      gender: gender || null, // ✅ Ajouté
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
    let leaveBalanceWarning = null;
    try {
      await LeaveBalance.create({
        employee_id: employee.id,
        year: new Date().getFullYear()
      });
    } catch (leaveErr) {
      leaveBalanceWarning = `Solde de congé non créé: ${leaveErr.message}`;
      logger.error(`LeaveBalance creation failed for employee ${employee.id}: ${leaveErr.message}`, leaveErr);
    }

    const response = { success: true, data: employee };
    if (leaveBalanceWarning) {
      response.warning = leaveBalanceWarning;
    }
    res.status(201).json(response);
  } catch (error) {
    logger.error('Create employee error:', error);
    const message = formatSequelizeError(error);
    const status = error.name === 'SequelizeUniqueConstraintError' || error.name === 'SequelizeValidationError' ? 400 : 500;
    res.status(status).json({ success: false, message });
  }
};

// GET ALL with pagination
const getEmployees = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, parseInt(req.query.limit) || 10);
    const offset = (page - 1) * limit;
    const search = (req.query.search || '').trim();

    const { count, rows } = await employeeService.findAll({ page, limit, offset, search });

    res.json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        page,
        totalPages: Math.ceil(count / limit),
        limit
      }
    });
  } catch (error) {
    logger.error('Get employees error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET BY ID
const getEmployeeById = async (req, res) => {
  try {
    const employee = await employeeService.findById(req.params.id);
    res.json({ success: true, data: employee });
  } catch (error) {
    if (error.message === 'EMPLOYEE_NOT_FOUND') {
      return res.status(404).json({ success: false, message: 'Employé non trouvé' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// SEARCH
const searchEmployees = async (req, res) => {
  try {
    const query = (req.query.q || req.query.search || '').trim();
    if (!query || query.length < 2) {
      return res.json({ success: true, data: [] });
    }
    const employees = await employeeService.search(query);
    res.json({ success: true, data: employees });
  } catch (error) {
    logger.error('Search employees error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE
const updateEmployee = async (req, res) => {
  try {
    const employee = await employeeService.update(req.params.id, req.body);
    res.json({ success: true, data: employee });
  } catch (error) {
    if (error.message === 'EMPLOYEE_NOT_FOUND') {
      return res.status(404).json({ success: false, message: 'Employé non trouvé' });
    }
    const message = formatSequelizeError(error);
    const status = error.name === 'SequelizeUniqueConstraintError' ? 400 : 500;
    res.status(status).json({ success: false, message });
  }
};

// DELETE (soft)
const deleteEmployee = async (req, res) => {
  try {
    await employeeService.delete(req.params.id);
    res.json({ success: true, message: 'Employé supprimé' });
  } catch (error) {
    if (error.message === 'EMPLOYEE_NOT_FOUND') {
      return res.status(404).json({ success: false, message: 'Employé non trouvé' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// IMPORT EXCEL
const importEmployees = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Aucun fichier fourni' });
    }
    const result = await excelService.importEmployees(req.file.path);
    res.json({
      success: true,
      message: `${result.created} employés créés, ${result.updated} mis à jour, ${result.errors.length} erreurs`,
      details: result
    });
  } catch (error) {
    logger.error('Import error:', error);
    res.status(500).json({ success: false, message: error.message });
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
    logger.error('Export error:', error);
    res.status(500).json({ success: false, message: error.message });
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