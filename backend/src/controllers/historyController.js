// src/controllers/historyController.js
const { sequelize } = require('../models');
const logger = require('../config/logger');

/**
 * Récupérer l'historique des actions d'un utilisateur
 */
const getUserHistory = async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 50, offset = 0 } = req.query;

    const [history] = await sequelize.query(
      `SELECT * FROM audit_log 
       WHERE user_id = ? 
       ORDER BY created_at DESC 
       LIMIT ? OFFSET ?`,
      {
        replacements: [userId, parseInt(limit), parseInt(offset)],
        type: sequelize.QueryTypes.SELECT
      }
    );

    res.json({
      success: true,
      data: history,
      pagination: { limit: parseInt(limit), offset: parseInt(offset) }
    });
  } catch (error) {
    logger.error('Get user history error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Récupérer l'historique des congés d'un employé
 */
const getLeaveHistory = async (req, res) => {
  try {
    const { employeeId } = req.params;

    const [history] = await sequelize.query(
      `SELECT 
        lh.*,
        u.email as changed_by_email,
        u.role as changed_by_role
       FROM leave_history lh
       LEFT JOIN users u ON lh.changed_by = u.id
       WHERE lh.leave_request_id IN (
         SELECT id FROM leave_requests WHERE employee_id = ?
       )
       ORDER BY lh.changed_at DESC`,
      {
        replacements: [employeeId],
        type: sequelize.QueryTypes.SELECT
      }
    );

    res.json({ success: true, data: history });
  } catch (error) {
    logger.error('Get leave history error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Récupérer l'historique des documents (certificats)
 */
const getDocumentHistory = async (req, res) => {
  try {
    const { certificateId } = req.params;

    const [history] = await sequelize.query(
      `SELECT * FROM document_history 
       WHERE document_id = ? AND document_type = 'certificate'
       ORDER BY created_at DESC`,
      {
        replacements: [certificateId],
        type: sequelize.QueryTypes.SELECT
      }
    );

    res.json({ success: true, data: history });
  } catch (error) {
    logger.error('Get document history error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Récupérer toutes les actions récentes (dashboard)
 */
const getRecentActions = async (req, res) => {
  try {
    const { limit = 20 } = req.query;

    const [actions] = await sequelize.query(
      `SELECT 
        al.*,
        u.email as user_email,
        u.role as user_role
       FROM audit_log al
       LEFT JOIN users u ON al.user_id = u.id
       ORDER BY al.created_at DESC
       LIMIT ?`,
      {
        replacements: [parseInt(limit)],
        type: sequelize.QueryTypes.SELECT
      }
    );

    res.json({ success: true, data: actions });
  } catch (error) {
    logger.error('Get recent actions error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Journaliser une action (interne)
 */
const logAction = async (userId, action, tableName, recordId, oldValue = null, newValue = null, ipAddress = null) => {
  try {
    await sequelize.query(
      `INSERT INTO audit_log (user_id, action, table_name, record_id, old_value, new_value, ip_address, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
      {
        replacements: [
          userId, 
          action, 
          tableName, 
          recordId, 
          oldValue ? JSON.stringify(oldValue) : null,
          newValue ? JSON.stringify(newValue) : null,
          ipAddress
        ]
      }
    );
  } catch (error) {
    logger.error('Log action error:', error);
    throw new Error(`Audit log failed for action "${action}" on ${tableName}#${recordId}: ${error.message}`);
  }
};

module.exports = {
  getUserHistory,
  getLeaveHistory,
  getDocumentHistory,
  getRecentActions,
  logAction
};