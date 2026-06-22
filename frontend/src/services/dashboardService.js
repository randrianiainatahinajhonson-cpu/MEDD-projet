// src/services/dashboardService.js
import axios from 'axios';
import config from '../config/api';

const API_URL = config.apiUrl;

export const getStats = async () => {
  try {
    const token = localStorage.getItem('token') || localStorage.getItem('medd_token');
    const response = await axios.get(`${API_URL}/dashboard/stats`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data.data;
  } catch (error) {
    console.error('❌ Erreur dashboard/stats:', error.response?.data || error.message);
    throw error;
  }
};

export const getActivities = async () => {
  try {
    const token = localStorage.getItem('token') || localStorage.getItem('medd_token');
    const response = await axios.get(`${API_URL}/dashboard/activities`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data.data;
  } catch (error) {
    console.error('❌ Erreur dashboard/activities:', error.response?.data || error.message);
    throw error;
  }
};

export default { getStats, getActivities };