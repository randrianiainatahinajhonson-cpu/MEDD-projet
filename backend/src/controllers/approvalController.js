// src/controllers/approvalController.js
const { LeaveRequest, Approval, User, sequelize } = require('../models');
const leaveService = require('../services/leaveService');
const logger = require('../config/logger');

const approveByRH = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const leaveRequest = await LeaveRequest.findByPk(req.params.id, { transaction });
    if (!leaveRequest) {
      await transaction.rollback();
      return res.status(404).json({ success: false, message: 'Demande non trouvée' });
    }
    if (leaveRequest.status !== 'pending') {
      await transaction.rollback();
      return res.status(400).json({ success: false, message: 'Cette demande ne peut pas être approuvée' });
    }

    await Approval.create({
      leave_request_id: leaveRequest.id,
      approver_id: req.user.id,
      approval_level: 'rh',
      status: 'approved',
      comments: req.body.comments
    }, { transaction });

    leaveRequest.status = 'approved_by_rh';
    leaveRequest.rh_approval_date = new Date();
    leaveRequest.rh_approved_by = req.user.id;
    await leaveRequest.save({ transaction });

    await transaction.commit();
    res.json({ success: true, message: 'Demande approuvée par RH', data: leaveRequest });
  } catch (error) {
    await transaction.rollback();
    logger.error('RH approval error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const validateByDirector = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const leaveRequest = await LeaveRequest.findByPk(req.params.id, { transaction });
    if (!leaveRequest) {
      await transaction.rollback();
      return res.status(404).json({ success: false, message: 'Demande non trouvée' });
    }
    if (leaveRequest.status !== 'approved_by_rh') {
      await transaction.rollback();
      return res.status(400).json({ success: false, message: 'La demande doit d\'abord être approuvée par RH' });
    }

    await Approval.create({
      leave_request_id: leaveRequest.id,
      approver_id: req.user.id,
      approval_level: 'director',
      status: 'approved',
      comments: req.body.comments
    }, { transaction });

    leaveRequest.status = 'validated';
    leaveRequest.director_validation_date = new Date();
    leaveRequest.director_validated_by = req.user.id;
    await leaveRequest.save({ transaction });

    // Mettre à jour solde
    await leaveService.updateLeaveBalance(leaveRequest.employee_id, leaveRequest.leave_type, leaveRequest.days_count);

    await transaction.commit();
    res.json({ success: true, message: 'Demande validée', data: leaveRequest });
  } catch (error) {
    await transaction.rollback();
    logger.error('Director validation error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const rejectLeave = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const leaveRequest = await LeaveRequest.findByPk(req.params.id, { transaction });
    if (!leaveRequest) {
      await transaction.rollback();
      return res.status(404).json({ success: false, message: 'Demande non trouvée' });
    }
    if (leaveRequest.status === 'validated') {
      await transaction.rollback();
      return res.status(400).json({ success: false, message: 'Une demande validée ne peut pas être rejetée' });
    }

    const approvalLevel = req.user.role === 'rh' ? 'rh' : 'director';
    await Approval.create({
      leave_request_id: leaveRequest.id,
      approver_id: req.user.id,
      approval_level: approvalLevel,
      status: 'rejected',
      comments: req.body.rejection_reason
    }, { transaction });

    leaveRequest.status = 'rejected';
    leaveRequest.rejection_reason = req.body.rejection_reason;
    await leaveRequest.save({ transaction });

    await transaction.commit();
    res.json({ success: true, message: 'Demande rejetée' });
  } catch (error) {
    await transaction.rollback();
    logger.error('Rejection error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { approveByRH, validateByDirector, rejectLeave };