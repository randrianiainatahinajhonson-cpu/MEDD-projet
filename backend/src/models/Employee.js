// backend/src/models/Employee.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Employee = sequelize.define('Employee', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  im: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: true,
    validate: {
      notEmpty: { msg: 'Le matricule IM est obligatoire' }
    }
  },
  full_name: {
    type: DataTypes.STRING(150),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Le nom complet est obligatoire' }
    }
  },
  // ✅ AJOUT DU CHAMP GENRE
  gender: {
    type: DataTypes.ENUM('M', 'F', 'Autre'),
    allowNull: true,
    defaultValue: null,
    comment: 'Genre de l\'employé (M: Masculin, F: Féminin, Autre)'
  },
  corps: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  categorie: {
    type: DataTypes.STRING(10),
    allowNull: true,
    defaultValue: 'VIII'
  },
  grade: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  fonction: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  direction: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  indice: {
    type: DataTypes.STRING(10),
    allowNull: true
  },
  date_entree: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    validate: {
      isDate: { msg: 'Date d\'entrée invalide' }
    }
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: true,
    validate: {
      isEmail: { msg: 'Email invalide' }
    }
  },
  phone: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('active', 'inactive', 'retired', 'suspended'),
    defaultValue: 'active'
  }
}, {
  tableName: 'employees',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['im'], unique: true },
    { fields: ['full_name'] },
    { fields: ['status'] },
    { fields: ['gender'] } // ✅ Index pour le genre
  ]
});

module.exports = Employee;