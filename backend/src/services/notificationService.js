// src/services/notificationService.js
const logger = require('../config/logger');

class NotificationService {
  async sendLeaveApproval(leaveRequest, approver) {
    logger.info(`Notification: Congé approuvé pour demande ${leaveRequest.id} par ${approver.email}`);
    // Implémentation email à ajouter
  }

  async sendLeaveRejection(leaveRequest, reason) {
    logger.info(`Notification: Congé rejeté pour demande ${leaveRequest.id} - Motif: ${reason}`);
  }

  async sendDocumentGenerated(document, employee) {
    logger.info(`Notification: Document ${document.certificate_number} généré pour ${employee.full_name}`);
  }
}

module.exports = new NotificationService();