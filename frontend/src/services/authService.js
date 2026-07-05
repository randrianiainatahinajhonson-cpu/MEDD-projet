// src/services/authService.js
import axios from 'axios';
import config from '../config/api';
import { handleRequest, getAuthToken, authHeaders } from './apiHelper';

// ✅ URL de base depuis la configuration
const API_URL = config.apiUrl;

const authService = {
  login: async (email, password) =>
    handleRequest('login', async () => {
      const response = await axios.post(`${API_URL}/auth/login`, { email, password });
      return response.data;
    }),

  register: async (userData) =>
    handleRequest('register', async () => {
      const response = await axios.post(`${API_URL}/auth/register`, userData);
      return response.data;
    }),

  getMe: async () =>
    handleRequest('getMe', async () => {
      if (!getAuthToken()) {
        throw new Error('Pas de token');
      }
      const response = await axios.get(`${API_URL}/auth/me`, {
        headers: authHeaders()
      });
      return response.data.data;
    }),

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('medd_token');
    localStorage.removeItem('user');
    localStorage.removeItem('medd_user');
    delete axios.defaults.headers.common['Authorization'];
  },

  isAuthenticated: () => {
    return !!getAuthToken();
  }
};

export default authService;
