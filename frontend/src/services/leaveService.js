// frontend/src/services/leaveService.js
import api from './api';
import { handleRequest } from './apiHelper';

const leaveService = {
  // Récupérer toutes les demandes de congé
  getLeaveRequests: async (params = {}) =>
    handleRequest('getLeaveRequests', async () => {
      const response = await api.get('/leaves', { params });
      return response.data;
    }),

  // Récupérer une demande de congé par ID
  getLeaveById: async (id) =>
    handleRequest('getLeaveById', async () => {
      const response = await api.get(`/leaves/${id}`);
      return response.data;
    }),

  // Créer une nouvelle demande de congé
  createLeaveRequest: async (leaveData) =>
    handleRequest('createLeaveRequest', async () => {
      const payload = {
        employee_id: leaveData.employee_id,
        type: leaveData.type || leaveData.leave_type,
        start_date: leaveData.start_date,
        end_date: leaveData.end_date,
        reason: leaveData.reason || ''
      };
      const response = await api.post('/leaves', payload);
      return response.data;
    }),

  // Mettre à jour une demande de congé
  updateLeaveRequest: async (id, data) =>
    handleRequest('updateLeaveRequest', async () => {
      const response = await api.put(`/leaves/${id}`, data);
      return response.data;
    }),

  // Supprimer une demande de congé
  deleteLeaveRequest: async (id) =>
    handleRequest('deleteLeaveRequest', async () => {
      const response = await api.delete(`/leaves/${id}`);
      return response.data;
    }),

  // Récupérer les statistiques des congés
  getLeaveStats: async () =>
    handleRequest('getLeaveStats', async () => {
      const response = await api.get('/leaves/stats');
      return response.data;
    }),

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
