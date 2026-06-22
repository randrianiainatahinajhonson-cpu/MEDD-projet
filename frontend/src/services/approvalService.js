import api from './api';

const approvalService = {
  // Étape 1 : Validation par la Direction des Ressources Humaines (Rôles autorisés : 'admin', 'rh')
  approveByRH: async (leaveId) => {
    const response = await api.put(`/approvals/${leaveId}/approve-rh`);
    return response.data;
  },

  // Étape 2 : Validation Finale par le Directeur (Rôles autorisés : 'admin', 'directeur')
  validateByDirector: async (leaveId) => {
    const response = await api.put(`/approvals/${leaveId}/validate`);
    return response.data;
  },

  // Action transverse : Rejet de la demande avec motif (Rôles : 'admin', 'rh', 'directeur')
  rejectLeaveRequest: async (leaveId, comment) => {
    const response = await api.put(`/approvals/${leaveId}/reject`, { comment });
    return response.data;
  }
};

export default approvalService;