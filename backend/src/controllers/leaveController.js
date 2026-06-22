// backend/src/controllers/leaveController.js
const { LeaveRequest, Employee, User } = require('../models'); // ✅ Ajouter User
const { Op } = require('sequelize'); // ✅ Ajouter Op
const logger = require('../config/logger');

// ✅ Fonction utilitaire pour calculer les jours
const calculateDays = (start_date, end_date) => {
  const start = new Date(start_date);
  const end = new Date(end_date);
  const diffTime = Math.abs(end - start);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
};

// ✅ Récupérer toutes les demandes de congé
const getLeaveRequests = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const status = req.query.status;

    const where = {};
    if (status) where.status = status;
    if (req.query.employee_id) where.employee_id = req.query.employee_id;

    const { count, rows } = await LeaveRequest.findAndCountAll({
      where,
      include: [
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
      ],
      limit,
      offset,
      order: [['created_at', 'DESC']]
    });

    res.json({
      success: true,
      data: rows,
      pagination: { total: count, page, totalPages: Math.ceil(count / limit), limit }
    });
  } catch (error) {
    logger.error('❌ Get leave requests error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur lors de la récupération des congés',
      error: error.message 
    });
  }
};

// ✅ Récupérer une demande de congé par ID
const getLeaveRequestById = async (req, res) => {
  try {
    const leaveRequest = await LeaveRequest.findByPk(req.params.id, {
      include: [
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
      ]
    });
    
    if (!leaveRequest) {
      return res.status(404).json({ 
        success: false, 
        message: 'Demande de congé non trouvée' 
      });
    }
    
    res.json({ 
      success: true, 
      data: leaveRequest 
    });
  } catch (error) {
    logger.error('❌ Get leave request by id error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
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
      return res.status(404).json({
        success: false,
        message: 'Employé non trouvé'
      });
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

    res.status(201).json({ 
      success: true, 
      data: leaveRequest,
      message: 'Demande de congé créée avec succès'
    });
  } catch (error) {
    logger.error('❌ Create leave request error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur lors de la création de la demande de congé',
      error: error.message 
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
      return res.status(404).json({
        success: false,
        message: 'Demande de congé non trouvée'
      });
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

    res.json({
      success: true,
      data: leaveRequest,
      message: 'Demande de congé mise à jour avec succès'
    });
  } catch (error) {
    logger.error('❌ Update leave request error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour',
      error: error.message
    });
  }
};

// ✅ Supprimer une demande de congé
const deleteLeaveRequest = async (req, res) => {
  try {
    const { id } = req.params;

    const leaveRequest = await LeaveRequest.findByPk(id);
    if (!leaveRequest) {
      return res.status(404).json({
        success: false,
        message: 'Demande de congé non trouvée'
      });
    }

    // Ne permettre la suppression que si en attente
    if (leaveRequest.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Impossible de supprimer une demande déjà traitée'
      });
    }

    await leaveRequest.destroy();

    res.json({
      success: true,
      message: 'Demande de congé supprimée avec succès'
    });
  } catch (error) {
    logger.error('❌ Delete leave request error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression',
      error: error.message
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

    res.json({
      success: true,
      data: {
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
      }
    });
  } catch (error) {
    logger.error('❌ Get leave stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des statistiques',
      error: error.message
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