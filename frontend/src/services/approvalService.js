import api from './api';

const approvalService = {
  approveByRH: async (leaveId) => {
    try {
      const response = await api.put(`/approvals/${leaveId}/approve-rh`);
      return response.data;
    } catch (error) {
      console.error('Erreur approveByRH:', error.response?.data || error.message);
      throw error;
    }
  },

  validateByDirector: async (leaveId) => {
    try {
      const response = await api.put(`/approvals/${leaveId}/validate`);
      return response.data;
    } catch (error) {
      console.error('Erreur validateByDirector:', error.response?.data || error.message);
      throw error;
    }
  },

  rejectLeaveRequest: async (leaveId, comment) => {
    try {
      const response = await api.put(`/approvals/${leaveId}/reject`, { comment });
      return response.data;
    } catch (error) {
      console.error('Erreur rejectLeaveRequest:', error.response?.data || error.message);
      throw error;
    }
  }
};

export default approvalService;