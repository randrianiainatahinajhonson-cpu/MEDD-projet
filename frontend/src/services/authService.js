// src/services/authService.js
import axios from 'axios';
import config from '../config/api';

// ✅ URL de base depuis la configuration
const API_URL = config.apiUrl;

const authService = {
  login: async (email, password) => {
    try {
      const response = await axios.post(`${API_URL}/auth/login`, { email, password });
      return response.data;
    } catch (error) {
      console.error('❌ Erreur login:', error.response?.data || error.message);
      throw error;
    }
  },

  register: async (userData) => {
    try {
      const response = await axios.post(`${API_URL}/auth/register`, userData);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur register:', error.response?.data || error.message);
      throw error;
    }
  },

  getMe: async () => {
    try {
      const token = localStorage.getItem('token') || localStorage.getItem('medd_token');
      if (!token) {
        throw new Error('Pas de token');
      }
      
      const response = await axios.get(`${API_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      return response.data.data;
    } catch (error) {
      console.error('❌ Erreur getMe:', error.response?.data || error.message);
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('medd_token');
    localStorage.removeItem('user');
    localStorage.removeItem('medd_user');
    delete axios.defaults.headers.common['Authorization'];
  },

  isAuthenticated: () => {
    const token = localStorage.getItem('token') || localStorage.getItem('medd_token');
    return !!token;
  }
};

export default authService;