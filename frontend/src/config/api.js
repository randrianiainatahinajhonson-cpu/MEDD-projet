// src/config/api.js

// Configuration centralisée de l'API
const config = {
    // URL de base de l'API
    apiUrl: 'http://localhost:5000/api',
    
    // Autres configurations
    timeout: 30000,
    maxRetries: 3,
    
    // Environnement
    isDevelopment: true,
    isProduction: false,
  };
  
  export default config;