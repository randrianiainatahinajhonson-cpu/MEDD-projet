// frontend/src/services/documentService.js
import api from './api';

const documentService = {
  // Générer un document
  generateDocument: async (employeeId, type, customOptions = {}) => {
    try {
      const payload = {
        employee_id: employeeId,
        type: type,
        options: customOptions
      };
      const response = await api.post('/documents/generate', payload);
      return response.data.data || response.data;
    } catch (error) {
      console.error('❌ Erreur generateDocument:', error.response?.data || error.message);
      throw error;
    }
  },

  // ✅ AJOUTER getCertificates (alias pour getAllDocuments)
  getCertificates: async (params = {}) => {
    try {
      const response = await api.get('/documents', { params });
      // Retourner les données (tableau ou objet selon la structure)
      return response.data.data || response.data;
    } catch (error) {
      console.error('❌ Erreur getCertificates:', error.response?.data || error.message);
      throw error;
    }
  },

  // Obtenir la liste de tous les documents générés
  getAllDocuments: async (params = {}) => {
    try {
      const response = await api.get('/documents', { params });
      return response.data.data || response.data;
    } catch (error) {
      console.error('❌ Erreur getAllDocuments:', error.response?.data || error.message);
      throw error;
    }
  },

  // Obtenir un document spécifique par son ID
  getDocumentById: async (id) => {
    try {
      if (!id || id === 'undefined') {
        throw new Error('ID de document invalide');
      }
      const response = await api.get(`/documents/${id}`);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur getDocumentById:', error.response?.data || error.message);
      throw error;
    }
  },

  // Supprimer un document
  deleteDocument: async (id) => {
    try {
      const response = await api.delete(`/documents/${id}`);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur deleteDocument:', error.response?.data || error.message);
      throw error;
    }
  },

  // Télécharger le document au format PDF
  downloadPDF: async (id) => {
    try {
      const response = await api.get(`/documents/download/${id}`, {
        responseType: 'blob'
      });
      return response.data;
    } catch (error) {
      console.error('❌ Erreur downloadPDF:', error.response?.data || error.message);
      throw error;
    }
  }
};

export default documentService;