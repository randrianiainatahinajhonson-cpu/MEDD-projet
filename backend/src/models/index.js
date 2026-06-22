// backend/src/models/index.js
const { sequelize } = require('../config/database');
const { Op } = require('sequelize');

// Importer tous les modèles
const User = require('./User');
const Employee = require('./Employee');
const LeaveRequest = require('./LeaveRequest');
const LeaveBalance = require('./LeaveBalance');
const Certificate = require('./Certificate');
const Approval = require('./Approval');
const Document = require('./Document'); // ✅ AJOUTER Document

// ============================================
// DÉFINIR LES RELATIONS
// ============================================

// User - Employee
User.belongsTo(Employee, {
  foreignKey: 'employee_id',
  as: 'employee'
});

Employee.hasOne(User, {
  foreignKey: 'employee_id',
  as: 'user'
});

// Employee - LeaveRequest
Employee.hasMany(LeaveRequest, {
  foreignKey: 'employee_id',
  as: 'leaveRequests'
});

LeaveRequest.belongsTo(Employee, {
  foreignKey: 'employee_id',
  as: 'employee'
});

// User - LeaveRequest
User.hasMany(LeaveRequest, {
  foreignKey: 'requested_by',
  as: 'requestedLeaves'
});

LeaveRequest.belongsTo(User, {
  foreignKey: 'requested_by',
  as: 'requester'
});

// Employee - LeaveBalance
Employee.hasOne(LeaveBalance, {
  foreignKey: 'employee_id',
  as: 'balance'
});

LeaveBalance.belongsTo(Employee, {
  foreignKey: 'employee_id',
  as: 'employee'
});

// Employee - Certificate
Employee.hasMany(Certificate, {
  foreignKey: 'employee_id',
  as: 'certificates'
});

Certificate.belongsTo(Employee, {
  foreignKey: 'employee_id',
  as: 'employee'
});

// User - Certificate
User.hasMany(Certificate, {
  foreignKey: 'created_by',
  as: 'createdCertificates'
});

Certificate.belongsTo(User, {
  foreignKey: 'created_by',
  as: 'creator'
});

// ✅ RELATIONS POUR DOCUMENT
Employee.hasMany(Document, {
  foreignKey: 'employee_id',
  as: 'documents'
});

Document.belongsTo(Employee, {
  foreignKey: 'employee_id',
  as: 'employee'
});

User.hasMany(Document, {
  foreignKey: 'generated_by',
  as: 'generatedDocuments'
});

Document.belongsTo(User, {
  foreignKey: 'generated_by',
  as: 'generator'
});

// LeaveRequest - Approval
LeaveRequest.hasMany(Approval, {
  foreignKey: 'leave_request_id',
  as: 'approvals'
});

Approval.belongsTo(LeaveRequest, {
  foreignKey: 'leave_request_id',
  as: 'leaveRequest'
});

// User - Approval
User.hasMany(Approval, {
  foreignKey: 'approver_id',
  as: 'approvals'
});

Approval.belongsTo(User, {
  foreignKey: 'approver_id',
  as: 'approver'
});

// ============================================
// EXPORTER
// ============================================
module.exports = {
  sequelize,
  Op,
  User,
  Employee,
  LeaveRequest,
  LeaveBalance,
  Certificate,
  Approval,
  Document // ✅ EXPORTER Document
};