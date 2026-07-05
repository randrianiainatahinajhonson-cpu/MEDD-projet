// src/controllers/approvalController.js
const { LeaveRequest, Approval, User, sequelize } = require('../models');
const leaveService = require('../services/leaveService');
const { sendSuccess, sendError } = require('../utils/apiResponse');

// Erreur métier permettant d'interrompre une transaction avec un code HTTP.
class HttpError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

/**
 * Exécute un handler au sein d'une transaction Sequelize.
 * Commit puis renvoie une réponse de succès si le handler réussit ;
 * rollback puis renvoie l'erreur appropriée sinon. Factorise le bloc
 * transaction/rollback/catch répété par chaque action d'approbation.
 *
 * @param {import('express').Response} res
 * @param {string} logLabel - Libellé de log en cas d'erreur inattendue.
 * @param {(transaction) => Promise<{ message?: string, data?: any }>} handler
 */
const runInTransaction = async (res, logLabel, handler) => {
  const transaction = await sequelize.transaction();
  try {
    const result = await handler(transaction);
    await transaction.commit();
    return sendSuccess(res, result?.data, { message: result?.message });
  } catch (error) {
    await transaction.rollback();
    if (error instanceof HttpError) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    return sendError(res, error, { logLabel });
  }
};

const approveByRH = async (req, res) =>
  runInTransaction(res, 'RH approval error:', async (transaction) => {
    const leaveRequest = await LeaveRequest.findByPk(req.params.id, { transaction });
    if (!leaveRequest) {
      throw new HttpError(404, 'Demande non trouvée');
    }
    if (leaveRequest.status !== 'pending') {
      throw new HttpError(400, 'Cette demande ne peut pas être approuvée');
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

    return { message: 'Demande approuvée par RH', data: leaveRequest };
  });

const validateByDirector = async (req, res) =>
  runInTransaction(res, 'Director validation error:', async (transaction) => {
    const leaveRequest = await LeaveRequest.findByPk(req.params.id, { transaction });
    if (!leaveRequest) {
      throw new HttpError(404, 'Demande non trouvée');
    }
    if (leaveRequest.status !== 'approved_by_rh') {
      throw new HttpError(400, 'La demande doit d\'abord être approuvée par RH');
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

    return { message: 'Demande validée', data: leaveRequest };
  });

const rejectLeave = async (req, res) =>
  runInTransaction(res, 'Rejection error:', async (transaction) => {
    const leaveRequest = await LeaveRequest.findByPk(req.params.id, { transaction });
    if (!leaveRequest) {
      throw new HttpError(404, 'Demande non trouvée');
    }
    if (leaveRequest.status === 'validated') {
      throw new HttpError(400, 'Une demande validée ne peut pas être rejetée');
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

    return { message: 'Demande rejetée' };
  });

module.exports = { approveByRH, validateByDirector, rejectLeave };
