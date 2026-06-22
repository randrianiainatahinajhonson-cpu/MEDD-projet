// frontend/src/services/leaveService.js
import api from './api';

const leaveService = {
  // Récupérer toutes les demandes de congé
  getLeaveRequests: async (params = {}) => {
    try {
      const response = await api.get('/leaves', { params });
      
      // ✅ Retourner la structure complète pour que le composant puisse extraire data
      return response.data;
    } catch (error) {
      console.error('❌ Erreur getLeaveRequests:', error.response?.data || error.message);
      throw error;
    }
  },

  // Récupérer une demande de congé par ID
  getLeaveById: async (id) => {
    try {
      const response = await api.get(`/leaves/${id}`);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur getLeaveById:', error.response?.data || error.message);
      throw error;
    }
  },

  // Créer une nouvelle demande de congé
  createLeaveRequest: async (leaveData) => {
    try {
      const payload = {
        employee_id: leaveData.employee_id,
        type: leaveData.type || leaveData.leave_type,
        start_date: leaveData.start_date,
        end_date: leaveData.end_date,
        reason: leaveData.reason || ''
      };
      const response = await api.post('/leaves', payload);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur createLeaveRequest:', error.response?.data || error.message);
      throw error;
    }
  },

  // Mettre à jour une demande de congé
  updateLeaveRequest: async (id, data) => {
    try {
      const response = await api.put(`/leaves/${id}`, data);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur updateLeaveRequest:', error.response?.data || error.message);
      throw error;
    }
  },

  // Supprimer une demande de congé
  deleteLeaveRequest: async (id) => {
    try {
      const response = await api.delete(`/leaves/${id}`);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur deleteLeaveRequest:', error.response?.data || error.message);
      throw error;
    }
  },

  // Récupérer les statistiques des congés
  getLeaveStats: async () => {
    try {
      const response = await api.get('/leaves/stats');
      return response.data;
    } catch (error) {
      console.error('❌ Erreur getLeaveStats:', error.response?.data || error.message);
      throw error;
    }
  },

  // Approuver par RH
  approveByRH: async (id) => {
    return leaveService.updateLeaveRequest(id, { status: 'approved_by_rh' });
  },

  // Approuver par Directeur
  approveByDirector: async (id) => {
    return leaveService.updateLeaveRequest(id, { status: 'approved_by_director' });
  },

  // Valider définitivement
  validateLeave: async (id) => {
    return leaveService.updateLeaveRequest(id, { status: 'validated' });
  },

  // Rejeter avec motif
  rejectLeave: async (id, reason) => {
    return leaveService.updateLeaveRequest(id, { 
      status: 'rejected', 
      rejection_reason: reason 
    });
  }
};

export default leaveService;