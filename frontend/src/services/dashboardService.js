// src/services/dashboardService.js
import axios from 'axios';
import config from '../config/api';
import { handleRequest, authHeaders } from './apiHelper';

const API_URL = config.apiUrl;

export const getStats = async () =>
  handleRequest('dashboard/stats', async () => {
    const response = await axios.get(`${API_URL}/dashboard/stats`, {
      headers: authHeaders()
    });
    return response.data.data;
  });

export const getActivities = async () =>
  handleRequest('dashboard/activities', async () => {
    const response = await axios.get(`${API_URL}/dashboard/activities`, {
      headers: authHeaders()
    });
    return response.data.data;
  });

export default { getStats, getActivities };
