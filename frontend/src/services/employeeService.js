// frontend/src/services/employeeService.js
import api from './api';

const employeeService = {
  // Récupérer la liste complète des agents
  getAllEmployees: async (params = {}) => {
    try {
      const response = await api.get('/employees', { params });
      return response.data;
    } catch (error) {
      console.error('❌ Erreur getAllEmployees:', error.response?.data || error.message);
      throw error;
    }
  },

  // ✅ Rechercher un agent par son Nom ou son Numéro de Matricule (IM) - CORRIGÉ
  searchEmployees: async (query) => {
    try {
      const response = await api.get(`/employees/search?q=${encodeURIComponent(query)}`);
      console.log('📥 Réponse brute de search:', response.data);
      
      // ✅ Retourner la structure complète pour que le composant puisse extraire data
      return response.data;
    } catch (error) {
      console.error('❌ Erreur searchEmployees:', error.response?.data || error.message);
      throw error;
    }
  },

  // Récupérer les détails d'un agent spécifique
  getEmployeeById: async (id) => {
    try {
      const response = await api.get(`/employees/${id}`);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur getEmployeeById:', error.response?.data || error.message);
      throw error;
    }
  },

  // Création d'un nouvel agent
  createEmployee: async (employeeData) => {
    try {
      const response = await api.post('/employees', employeeData);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur createEmployee:', error.response?.data || error.message);
      throw error;
    }
  },

  // Mise à jour des informations d'un agent
  updateEmployee: async (id, employeeData) => {
    try {
      const response = await api.put(`/employees/${id}`, employeeData);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur updateEmployee:', error.response?.data || error.message);
      throw error;
    }
  },

  // Suppression d'un agent
  deleteEmployee: async (id) => {
    try {
      const response = await api.delete(`/employees/${id}`);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur deleteEmployee:', error.response?.data || error.message);
      throw error;
    }
  },

  // Importation d'un fichier Excel
  importExcel: async (file) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      const response = await api.post('/employees/import', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error('❌ Erreur importExcel:', error.response?.data || error.message);
      throw error;
    }
  },

  // Exporter la base des employés sous format Excel
  exportToExcel: async () => {
    try {
      const response = await api.get('/employees/export', {
        responseType: 'blob',
      });
      return response.data;
    } catch (error) {
      console.error('❌ Erreur exportToExcel:', error.response?.data || error.message);
      throw error;
    }
  }
};

export default employeeService;