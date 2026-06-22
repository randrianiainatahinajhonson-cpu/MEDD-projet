// src/services/leaveService.js
const { LeaveRequest, LeaveBalance, sequelize } = require('../models');
const { Op } = require('sequelize');

class LeaveService {
  calculateDays(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  }

  async checkLeaveBalance(employeeId, leaveType, days) {
    const balance = await LeaveBalance.findOne({ where: { employee_id: employeeId } });
    if (!balance) {
      throw new Error('Solde de congé non trouvé');
    }
    if (leaveType === 'annual') {
      const remaining = balance.annual_leave_total - balance.annual_leave_used;
      if (remaining < days) {
        throw new Error(`Solde insuffisant. Restant: ${remaining} jours`);
      }
    }
    return true;
  }

  async updateLeaveBalance(employeeId, leaveType, days) {
    const balance = await LeaveBalance.findOne({ where: { employee_id: employeeId } });
    if (!balance) throw new Error('Solde non trouvé');
    if (leaveType === 'annual') {
      await balance.update({ annual_leave_used: balance.annual_leave_used + days });
    }
    return balance;
  }

  async checkOverlappingLeaves(employeeId, startDate, endDate, excludeId = null) {
    const where = {
      employee_id: employeeId,
      status: { [Op.in]: ['pending', 'approved_by_rh', 'validated'] },
      [Op.or]: [
        { start_date: { [Op.between]: [startDate, endDate] } },
        { end_date: { [Op.between]: [startDate, endDate] } },
        { [Op.and]: [{ start_date: { [Op.lte]: startDate } }, { end_date: { [Op.gte]: endDate } }] }
      ]
    };
    if (excludeId) where.id = { [Op.ne]: excludeId };
    const overlapping = await LeaveRequest.findOne({ where });
    return !!overlapping;
  }
}

module.exports = new LeaveService();