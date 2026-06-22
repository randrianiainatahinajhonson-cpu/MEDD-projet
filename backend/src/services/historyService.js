// src/services/historyService.js
const logger = require('../config/logger');

class HistoryService {
  async logAction({ userId, action, entityType, entityId, oldValue, newValue, ipAddress }) {
    try {
      // Log dans la console pour le débogage
      console.log(`📝 [HISTORY] User: ${userId}, Action: ${action}, Entity: ${entityType}, ID: ${entityId}`);
      
      // Pour l'instant, on loggue simplement
      logger.info(`[HISTORY] User: ${userId}, Action: ${action}, Entity: ${entityType}, ID: ${entityId}`);
      
      // TODO: Plus tard, on pourra enregistrer dans la base de données
      // await sequelize.query(
      //   `INSERT INTO audit_log (user_id, action, table_name, record_id, old_value, new_value, ip_address, created_at)
      //    VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
      //   { replacements: [userId, action, entityType, entityId, 
      //     oldValue ? JSON.stringify(oldValue) : null,
      //     newValue ? JSON.stringify(newValue) : null,
      //     ipAddress || null] }
      // );
      
      return true;
    } catch (error) {
      logger.error('History log error:', error);
      return false;
    }
  }

  async getHistoryByUser(userId, limit = 50) {
    try {
      // TODO: Implémenter la récupération depuis la base
      return [];
    } catch (error) {
      logger.error('Get history error:', error);
      return [];
    }
  }

  async getRecentActions(limit = 20) {
    try {
      // TODO: Implémenter la récupération depuis la base
      return [];
    } catch (error) {
      logger.error('Get recent actions error:', error);
      return [];
    }
  }
}

module.exports = new HistoryService();