// frontend/src/services/documentService.js
import api from './api';
import { handleRequest } from './apiHelper';

const documentService = {
  // Générer un document
  generateDocument: async (employeeId, type, customOptions = {}) =>
    handleRequest('generateDocument', async () => {
      const payload = {
        employee_id: employeeId,
        type: type,
        options: customOptions
      };
      const response = await api.post('/documents/generate', payload);
      return response.data.data || response.data;
    }),

  // ✅ getCertificates (alias pour getAllDocuments)
  getCertificates: async (params = {}) =>
    handleRequest('getCertificates', async () => {
      const response = await api.get('/documents', { params });
      return response.data.data || response.data;
    }),

  // Obtenir la liste de tous les documents générés
  getAllDocuments: async (params = {}) =>
    handleRequest('getAllDocuments', async () => {
      const response = await api.get('/documents', { params });
      return response.data.data || response.data;
    }),

  // Obtenir un document spécifique par son ID
  getDocumentById: async (id) =>
    handleRequest('getDocumentById', async () => {
      if (!id || id === 'undefined') {
        throw new Error('ID de document invalide');
      }
      const response = await api.get(`/documents/${id}`);
      return response.data;
    }),

  // Supprimer un document
  deleteDocument: async (id) =>
    handleRequest('deleteDocument', async () => {
      const response = await api.delete(`/documents/${id}`);
      return response.data;
    }),

  // Télécharger le document au format PDF
  downloadPDF: async (id) =>
    handleRequest('downloadPDF', async () => {
      const response = await api.get(`/documents/download/${id}`, {
        responseType: 'blob'
      });
      return response.data;
    })
};

export default documentService;
