// frontend/src/services/employeeService.js
import api from './api';
import { handleRequest } from './apiHelper';

const employeeService = {
  // Récupérer la liste complète des agents
  getAllEmployees: async (params = {}) =>
    handleRequest('getAllEmployees', async () => {
      const response = await api.get('/employees', { params });
      return response.data;
    }),

  // ✅ Rechercher un agent par son Nom ou son Numéro de Matricule (IM)
  searchEmployees: async (query) =>
    handleRequest('searchEmployees', async () => {
      const response = await api.get(`/employees/search?q=${encodeURIComponent(query)}`);
      console.log('📥 Réponse brute de search:', response.data);
      return response.data;
    }),

  // Récupérer les détails d'un agent spécifique
  getEmployeeById: async (id) =>
    handleRequest('getEmployeeById', async () => {
      const response = await api.get(`/employees/${id}`);
      return response.data;
    }),

  // Création d'un nouvel agent
  createEmployee: async (employeeData) =>
    handleRequest('createEmployee', async () => {
      const response = await api.post('/employees', employeeData);
      return response.data;
    }),

  // Mise à jour des informations d'un agent
  updateEmployee: async (id, employeeData) =>
    handleRequest('updateEmployee', async () => {
      const response = await api.put(`/employees/${id}`, employeeData);
      return response.data;
    }),

  // Suppression d'un agent
  deleteEmployee: async (id) =>
    handleRequest('deleteEmployee', async () => {
      const response = await api.delete(`/employees/${id}`);
      return response.data;
    }),

  // Importation d'un fichier Excel
  importExcel: async (file) =>
    handleRequest('importExcel', async () => {
      const formData = new FormData();
      formData.append('file', file);
      const response = await api.post('/employees/import', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    }),

  // Exporter la base des employés sous format Excel
  exportToExcel: async () =>
    handleRequest('exportToExcel', async () => {
      const response = await api.get('/employees/export', {
        responseType: 'blob',
      });
      return response.data;
    })
};

export default employeeService;
