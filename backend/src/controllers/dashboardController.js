// src/controllers/dashboardController.js
const { Employee, LeaveRequest, Certificate } = require('../models');
const { Op } = require('sequelize');
const logger = require('../config/logger');

// Fonction utilitaire pour les requêtes sécurisées
// Tracks failures so callers can report partial-data responses
const safeQuery = async (fn, defaultValue = 0) => {
  try {
    const result = await fn();
    return { value: result || defaultValue, error: null };
  } catch (error) {
    logger.error(`Dashboard query failed: ${error.message}`, error);
    return { value: defaultValue, error: error.message };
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

    const results = [totalEmployees, pendingLeaves, approvedLeaves, totalCertificates];
    const errors = results.filter(r => r.error).map(r => r.error);

    res.json({
      success: errors.length === 0,
      partial: errors.length > 0 && errors.length < results.length,
      data: {
        totalEmployees: totalEmployees.value,
        pendingLeaves: pendingLeaves.value,
        approvedLeaves: approvedLeaves.value,
        totalCertificates: totalCertificates.value
      },
      ...(errors.length > 0 && { warnings: errors })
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

    const results = [recentLeaves, recentCertificates];
    const errors = results.filter(r => r.error).map(r => r.error);

    res.json({
      success: errors.length === 0,
      partial: errors.length > 0 && errors.length < results.length,
      data: {
        recentLeaves: recentLeaves.value || [],
        recentCertificates: recentCertificates.value || []
      },
      ...(errors.length > 0 && { warnings: errors })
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