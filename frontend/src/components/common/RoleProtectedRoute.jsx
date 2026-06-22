import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
// CORRECTION : Importez useAuth depuis AuthContext
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

export const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <LoadingSpinner message="Vérification de la session en cours..." />;
  
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export const RoleProtectedRoute = ({ allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) return <LoadingSpinner message="Analyse des droits d'accès ministériels..." />;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Vérification stricte des rôles
  if (!allowedRoles.includes(user?.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};