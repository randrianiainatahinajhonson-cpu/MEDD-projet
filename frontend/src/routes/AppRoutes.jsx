// src/routes/AppRoutes.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Layout
import MainLayout from '../components/layouts/MainLayout';
import AuthLayout from '../components/layouts/AuthLayout';

// ✅ Correction des imports - Auth est un dossier
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';

// Pages
import Dashboard from '../pages/Dashboard';
import EmployeeList from '../pages/Employees/EmployeeList';
import EmployeeImportExport from '../pages/Employees/EmployeeImportExport';
import LeaveList from '../pages/LeaveRequests/LeaveList';
import LeaveForm from '../pages/LeaveRequests/LeaveForm';
import DocumentGenerator from '../pages/AdministrativeDocuments/DocumentGenerator';
import DocumentHistory from '../pages/AdministrativeDocuments/DocumentHistory';
import About from '../pages/About';
import Contact from '../pages/Contact';
import NotFound from '../pages/NotFound';
import Unauthorized from '../pages/Unauthorized';

// Route protégée
const PrivateRoute = ({ children, allowedRoles = [] }) => {
  const { user, isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div style={{ width: '48px', height: '48px', border: '3px solid #e5e7eb', borderTop: '3px solid #1a3a5c', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      </div>
    );
  }
  
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  
  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  
  return children;
};

const AppRoutes = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      {/* Routes publiques */}
      <Route 
        path="/login" 
        element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} 
      />
      <Route 
        path="/register" 
        element={isAuthenticated ? <Navigate to="/" replace /> : <Register />} 
      />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Routes protégées */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <MainLayout>
              <Dashboard />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/employees"
        element={
          <PrivateRoute allowedRoles={['admin', 'rh']}>
            <MainLayout>
              <EmployeeList />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/add-employee"
        element={
          <PrivateRoute allowedRoles={['admin', 'rh']}>
            <MainLayout>
              <EmployeeImportExport />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/leaves"
        element={
          <PrivateRoute>
            <MainLayout>
              <LeaveList />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/leaves/new"
        element={
          <PrivateRoute allowedRoles={['admin', 'rh', 'directeur']}>
            <MainLayout>
              <LeaveForm />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/certificate"
        element={
          <PrivateRoute allowedRoles={['admin', 'rh', 'directeur']}>
            <MainLayout>
              <DocumentGenerator />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/certificates/history"
        element={
          <PrivateRoute allowedRoles={['admin', 'rh']}>
            <MainLayout>
              <DocumentHistory />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/about"
        element={
          <PrivateRoute>
            <MainLayout>
              <About />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/contact"
        element={
          <PrivateRoute>
            <MainLayout>
              <Contact />
            </MainLayout>
          </PrivateRoute>
        }
      />
      // ...
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />

      {/* 404 */}
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
};

export default AppRoutes;