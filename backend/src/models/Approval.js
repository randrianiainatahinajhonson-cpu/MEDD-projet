// src/models/Approval.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Approval = sequelize.define('Approval', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  leave_request_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'leave_requests', key: 'id' }
  },
  approver_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'users', key: 'id' }
  },
  approval_level: {
    type: DataTypes.ENUM('rh', 'director', 'admin'),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('approved', 'rejected'),
    allowNull: false
  },
  comments: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  approved_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'approvals',
  timestamps: false,
  underscored: true
});

module.exports = Approval;