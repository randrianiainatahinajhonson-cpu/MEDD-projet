// src/models/LeaveRequest.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const LeaveRequest = sequelize.define('LeaveRequest', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  employee_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'employees',
      key: 'id'
    }
  },
  type: {
    type: DataTypes.ENUM('annual', 'sick', 'maternity', 'paternity', 'unpaid', 'other'),
    allowNull: false,
    defaultValue: 'annual'
  },
  start_date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  end_date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  duration: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: 'Nombre de jours de congé'
  },
  reason: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved_by_rh', 'approved_by_director', 'validated', 'rejected', 'cancelled'),
    allowNull: false,
    defaultValue: 'pending'
  },
  rh_approval_date: {
    type: DataTypes.DATE,
    allowNull: true
  },
  director_approval_date: {
    type: DataTypes.DATE,
    allowNull: true
  },
  rejection_reason: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  attachment_url: {
    type: DataTypes.STRING,
    allowNull: true
  },
  requested_by: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  approved_by_rh: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  approved_by_director: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  tableName: 'leave_requests',
  timestamps: true,
  underscored: true,
  paranoid: true, // Soft delete
  indexes: [
    {
      fields: ['employee_id']
    },
    {
      fields: ['status']
    },
    {
      fields: ['start_date']
    },
    {
      fields: ['end_date']
    }
  ]
});

// Méthodes d'instance
LeaveRequest.prototype.isPending = function() {
  return this.status === 'pending' || this.status === 'approved_by_rh';
};

LeaveRequest.prototype.isApproved = function() {
  return this.status === 'validated';
};

LeaveRequest.prototype.isRejected = function() {
  return this.status === 'rejected';
};

LeaveRequest.prototype.canBeCancelled = function() {
  return this.isPending() && new Date(this.start_date) > new Date();
};

// Méthodes statiques
LeaveRequest.getPendingRequests = async function() {
  return this.findAll({
    where: {
      status: {
        [Op.in]: ['pending', 'approved_by_rh']
      }
    },
    order: [['created_at', 'ASC']]
  });
};

LeaveRequest.getRequestsByEmployee = async function(employeeId) {
  return this.findAll({
    where: { employee_id: employeeId },
    order: [['created_at', 'DESC']]
  });
};

LeaveRequest.getRequestsByStatus = async function(status) {
  return this.findAll({
    where: { status },
    order: [['created_at', 'DESC']]
  });
};

module.exports = LeaveRequest;