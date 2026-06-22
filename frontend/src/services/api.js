import axios from 'axios';

// Configuration de l'instance de base alignée sur l'URL de votre serveur Express
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour injecter automatiquement le token JWT dans les en-têtes
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('medd_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur de réponse pour intercepter globalement les erreurs d'authentification (Token expiré)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('medd_token');
      localStorage.removeItem('medd_user');
      // Redirection optionnelle ou rechargement pour renvoyer à la page d'authentification
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;