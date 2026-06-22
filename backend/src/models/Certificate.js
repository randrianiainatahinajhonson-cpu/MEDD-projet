// src/models/Certificate.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Certificate = sequelize.define('Certificate', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  employee_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'employees', key: 'id' }
  },
  certificate_number: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  certificate_type: {
    type: DataTypes.ENUM('administrative', 'non_interruption', 'prise_service', 'conge_validation'),
    allowNull: false
  },
  issue_date: {
    type: DataTypes.DATEONLY,
    defaultValue: DataTypes.NOW
  },
  content_snapshot: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  pdf_path: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  generated_by: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: { model: 'users', key: 'id' }
  },
  status: {
    type: DataTypes.ENUM('generated', 'downloaded', 'printed', 'cancelled'),
    defaultValue: 'generated'
  },
  download_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  print_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'certificates',
  timestamps: true,
  underscored: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = Certificate;