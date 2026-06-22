import api from './api';

const historyService = {
  // Récupérer les traces d'audit et l'historique global des impressions au sein du MEDD
  getSystemHistory: async (filters = {}) => {
    const response = await api.get('/history', { params: filters });
    return response.data;
  }
};

export default historyService;