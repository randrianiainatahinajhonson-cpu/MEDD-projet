// backend/src/controllers/leaveController.js
const { LeaveRequest, Employee, User } = require('../models');
const { Op } = require('sequelize');
const {
  sendSuccess,
  sendError,
  sendNotFound,
  getPagination,
  buildPagination
} = require('../utils/apiResponse');

// ✅ Fonction utilitaire pour calculer les jours
const calculateDays = (start_date, end_date) => {
  const start = new Date(start_date);
  const end = new Date(end_date);
  const diffTime = Math.abs(end - start);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
};

// Associations chargées pour une demande de congé
const leaveIncludes = [
  {
    model: Employee,
    as: 'employee',
    attributes: ['id', 'im', 'full_name', 'fonction', 'direction']
  },
  {
    model: User,
    as: 'requester',
    attributes: ['id', 'email']
  }
];

// ✅ Récupérer toutes les demandes de congé
const getLeaveRequests = async (req, res) => {
  try {
    const { page, limit, offset } = getPagination(req.query, { defaultLimit: 10 });
    const status = req.query.status;

    const where = {};
    if (status) where.status = status;
    if (req.query.employee_id) where.employee_id = req.query.employee_id;

    const { count, rows } = await LeaveRequest.findAndCountAll({
      where,
      include: leaveIncludes,
      limit,
      offset,
      order: [['created_at', 'DESC']]
    });

    return sendSuccess(res, rows, { pagination: buildPagination(count, page, limit) });
  } catch (error) {
    return sendError(res, error, {
      logLabel: '❌ Get leave requests error:',
      message: 'Erreur lors de la récupération des congés',
      extra: { error: error.message }
    });
  }
};

// ✅ Récupérer une demande de congé par ID
const getLeaveRequestById = async (req, res) => {
  try {
    const leaveRequest = await LeaveRequest.findByPk(req.params.id, {
      include: leaveIncludes
    });

    if (!leaveRequest) {
      return sendNotFound(res, 'Demande de congé non trouvée');
    }

    return sendSuccess(res, leaveRequest);
  } catch (error) {
    return sendError(res, error, { logLabel: '❌ Get leave request by id error:' });
  }
};

// ✅ Créer une nouvelle demande de congé
const createLeaveRequest = async (req, res) => {
  try {
    const { employee_id, start_date, end_date, leave_type, reason } = req.body;
    const requested_by = req.user.id;

    // Calculer la durée
    const duration = calculateDays(start_date, end_date);

    // Vérifier que l'employé existe
    const employee = await Employee.findByPk(employee_id);
    if (!employee) {
      return sendNotFound(res, 'Employé non trouvé');
    }

    // Vérifier les chevauchements
    const overlapping = await LeaveRequest.findOne({
      where: {
        employee_id,
        status: { [Op.in]: ['pending', 'approved_by_rh', 'approved_by_director'] },
        [Op.or]: [
          {
            start_date: { [Op.between]: [start_date, end_date] }
          },
          {
            end_date: { [Op.between]: [start_date, end_date] }
          },
          {
            [Op.and]: [
              { start_date: { [Op.lte]: start_date } },
              { end_date: { [Op.gte]: end_date } }
            ]
          }
        ]
      }
    });

    if (overlapping) {
      return res.status(400).json({
        success: false,
        message: 'Vous avez déjà une demande de congé sur cette période'
      });
    }

    // Créer la demande
    const leaveRequest = await LeaveRequest.create({
      employee_id,
      start_date,
      end_date,
      duration,
      type: leave_type || 'annual',
      reason: reason || null,
      status: 'pending',
      requested_by
    });

    return sendSuccess(res, leaveRequest, {
      statusCode: 201,
      message: 'Demande de congé créée avec succès'
    });
  } catch (error) {
    return sendError(res, error, {
      logLabel: '❌ Create leave request error:',
      message: 'Erreur lors de la création de la demande de congé',
      extra: { error: error.message }
    });
  }
};

// ✅ Mettre à jour une demande de congé
const updateLeaveRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, rejection_reason } = req.body;

    const leaveRequest = await LeaveRequest.findByPk(id);
    if (!leaveRequest) {
      return sendNotFound(res, 'Demande de congé non trouvée');
    }

    // Mise à jour du statut
    if (status) {
      leaveRequest.status = status;

      if (status === 'approved_by_rh') {
        leaveRequest.rh_approval_date = new Date();
        leaveRequest.approved_by_rh = req.user.id;
      }

      if (status === 'approved_by_director') {
        leaveRequest.director_approval_date = new Date();
        leaveRequest.approved_by_director = req.user.id;
      }

      if (status === 'rejected' && rejection_reason) {
        leaveRequest.rejection_reason = rejection_reason;
      }

      if (status === 'validated') {
        // Validation finale
      }
    }

    await leaveRequest.save();

    return sendSuccess(res, leaveRequest, { message: 'Demande de congé mise à jour avec succès' });
  } catch (error) {
    return sendError(res, error, {
      logLabel: '❌ Update leave request error:',
      message: 'Erreur lors de la mise à jour',
      extra: { error: error.message }
    });
  }
};

// ✅ Supprimer une demande de congé
const deleteLeaveRequest = async (req, res) => {
  try {
    const { id } = req.params;

    const leaveRequest = await LeaveRequest.findByPk(id);
    if (!leaveRequest) {
      return sendNotFound(res, 'Demande de congé non trouvée');
    }

    // Ne permettre la suppression que si en attente
    if (leaveRequest.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Impossible de supprimer une demande déjà traitée'
      });
    }

    await leaveRequest.destroy();

    return sendSuccess(res, undefined, { message: 'Demande de congé supprimée avec succès' });
  } catch (error) {
    return sendError(res, error, {
      logLabel: '❌ Delete leave request error:',
      message: 'Erreur lors de la suppression',
      extra: { error: error.message }
    });
  }
};

// ✅ Récupérer les statistiques des congés
const getLeaveStats = async (req, res) => {
  try {
    const [total, pending, approved, rejected] = await Promise.all([
      LeaveRequest.count(),
      LeaveRequest.count({ where: { status: { [Op.in]: ['pending', 'approved_by_rh'] } } }),
      LeaveRequest.count({ where: { status: 'validated' } }),
      LeaveRequest.count({ where: { status: 'rejected' } })
    ]);

    return sendSuccess(res, {
      total,
      pending,
      approved,
      rejected,
      byStatus: {
        pending: await LeaveRequest.count({ where: { status: 'pending' } }),
        approved_by_rh: await LeaveRequest.count({ where: { status: 'approved_by_rh' } }),
        approved_by_director: await LeaveRequest.count({ where: { status: 'approved_by_director' } }),
        validated: approved,
        rejected: rejected,
        cancelled: await LeaveRequest.count({ where: { status: 'cancelled' } })
      }
    });
  } catch (error) {
    return sendError(res, error, {
      logLabel: '❌ Get leave stats error:',
      message: 'Erreur lors de la récupération des statistiques',
      extra: { error: error.message }
    });
  }
};

module.exports = {
  getLeaveRequests,
  getLeaveRequestById,
  createLeaveRequest,
  updateLeaveRequest,
  deleteLeaveRequest,
  getLeaveStats
};
