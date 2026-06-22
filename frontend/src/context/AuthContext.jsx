// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import authService from '../services/authService';

// Création du contexte
export const AuthContext = createContext(null);

// Provider du contexte
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialisation de l'authentification au chargement
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // Vérifier les tokens dans localStorage
        const token = localStorage.getItem('token') || localStorage.getItem('medd_token');
        
        if (token) {
          // Configurer axios avec le token
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          
          // Récupérer les informations de l'utilisateur
          const userData = await authService.getMe();
          if (userData) {
            setUser(userData);
            console.log('✅ Utilisateur chargé:', userData.email);
          }
        }
      } catch (error) {
        console.error('❌ Erreur d\'initialisation:', error);
        // Si token invalide, nettoyer
        localStorage.removeItem('token');
        localStorage.removeItem('medd_token');
        delete axios.defaults.headers.common['Authorization'];
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Fonction de connexion
  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await authService.login(email, password);
      
      if (response?.success) {
        const userData = response.data;
        
        // Stocker le token
        localStorage.setItem('token', userData.token);
        localStorage.setItem('medd_token', userData.token);
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('medd_user', JSON.stringify(userData));
        
        // Configurer axios
        axios.defaults.headers.common['Authorization'] = `Bearer ${userData.token}`;
        
        setUser(userData);
        return { success: true, user: userData };
      }
      
      return { success: false, message: response?.message || 'Connexion échouée' };
    } catch (error) {
      const message = error.response?.data?.message || 'Erreur de connexion';
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  // Fonction d'inscription
  const register = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await authService.register(userData);
      if (response?.success) {
        return { success: true, data: response.data };
      }
      return { success: false, message: response?.message || 'Inscription échouée' };
    } catch (error) {
      const message = error.response?.data?.message || 'Erreur d\'inscription';
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  // Fonction de déconnexion
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('medd_token');
    localStorage.removeItem('user');
    localStorage.removeItem('medd_user');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
    console.log('🔓 Déconnexion effectuée');
  };

  // Fonctions de vérification des rôles
  const isAdmin = () => user?.role === 'admin';
  const isRH = () => user?.role === 'rh' || user?.role === 'admin';
  const isDirector = () => user?.role === 'directeur' || user?.role === 'admin';
  const isAuthenticated = () => !!user;

  // Valeurs exposées par le contexte
  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    isAdmin,
    isRH,
    isDirector,
    isAuthenticated: isAuthenticated()
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook personnalisé useAuth
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé à l\'intérieur d\'un AuthProvider');
  }
  return context;
};

export default useAuth;