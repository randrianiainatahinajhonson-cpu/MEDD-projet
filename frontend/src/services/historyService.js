import api from './api';

const historyService = {
  getSystemHistory: async (filters = {}) => {
    try {
      const response = await api.get('/history', { params: filters });
      return response.data;
    } catch (error) {
      console.error('Erreur getSystemHistory:', error.response?.data || error.message);
      throw error;
    }
  }
};

export default historyService;