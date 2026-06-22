const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const LeaveBalance = sequelize.define('LeaveBalance', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  employee_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
    references: {
      model: 'employees',
      key: 'id'
    }
  },
  year: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: new Date().getFullYear()
  },
  annual_leave_total: {
    type: DataTypes.INTEGER,
    defaultValue: 30
  },
  annual_leave_used: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  sick_leave_total: {
    type: DataTypes.INTEGER,
    defaultValue: 15
  },
  sick_leave_used: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  remaining_days: {
    type: DataTypes.VIRTUAL,
    get() {
      return this.annual_leave_total - this.annual_leave_used;
    }
  }
}, {
  tableName: 'leave_balances'
});

module.exports = LeaveBalance;