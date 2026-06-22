// src/controllers/dashboardController.js
const { Employee, LeaveRequest, Certificate } = require('../models');
const { Op } = require('sequelize');
const logger = require('../config/logger');

// Fonction utilitaire pour les requêtes sécurisées
const safeQuery = async (fn, defaultValue = 0) => {
  try {
    const result = await fn();
    return result || defaultValue;
  } catch (error) {
    logger.warn(`⚠️ Requête échouée: ${error.message}`);
    return defaultValue;
  }
};

const getStats = async (req, res) => {
  try {
    // Exécuter toutes les requêtes en parallèle avec gestion d'erreur
    const [totalEmployees, pendingLeaves, approvedLeaves, totalCertificates] = await Promise.all([
      safeQuery(() => Employee.count({ where: { status: 'active' } })),
      safeQuery(() => LeaveRequest.count({ where: { status: { [Op.in]: ['pending', 'approved_by_rh'] } } })),
      safeQuery(() => LeaveRequest.count({ where: { status: 'validated' } })),
      safeQuery(() => Certificate.count())
    ]);

    res.json({
      success: true,
      data: {
        totalEmployees,
        pendingLeaves,
        approvedLeaves,
        totalCertificates
      }
    });
  } catch (error) {
    logger.error('❌ Dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des statistiques',
      data: {
        totalEmployees: 0,
        pendingLeaves: 0,
        approvedLeaves: 0,
        totalCertificates: 0
      }
    });
  }
};

const getRecentActivities = async (req, res) => {
  try {
    const [recentLeaves, recentCertificates] = await Promise.all([
      safeQuery(async () => {
        if (!LeaveRequest || !Employee) return [];
        return await LeaveRequest.findAll({
          include: [{ 
            model: Employee, 
            as: 'employee', 
            attributes: ['id', 'im', 'full_name'] 
          }],
          limit: 10,
          order: [['created_at', 'DESC']]
        });
      }, []),
      safeQuery(async () => {
        if (!Certificate || !Employee) return [];
        return await Certificate.findAll({
          include: [{ 
            model: Employee, 
            as: 'employee', 
            attributes: ['id', 'im', 'full_name'] 
          }],
          limit: 10,
          order: [['created_at', 'DESC']]
        });
      }, [])
    ]);

    res.json({
      success: true,
      data: {
        recentLeaves: recentLeaves || [],
        recentCertificates: recentCertificates || []
      }
    });
  } catch (error) {
    logger.error('❌ Recent activities error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des activités',
      data: {
        recentLeaves: [],
        recentCertificates: []
      }
    });
  }
};

module.exports = { getStats, getRecentActivities };