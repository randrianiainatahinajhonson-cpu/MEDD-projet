// frontend/src/App.jsx
import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Contexts
import { AuthProvider, AuthContext } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

// Layout Components
import Navbar from './components/common/Navbar';
import Sidebar from './components/common/Sidebar';

// Pages
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Dashboard from './pages/Dashboard';
import EmployeeList from './pages/Employees/EmployeeList';
import EmployeeForm from './pages/Employees/EmployeeForm';
import EmployeeImportExport from './pages/Employees/EmployeeImportExport';
import LeaveList from './pages/LeaveRequests/LeaveList';
import LeaveForm from './pages/LeaveRequests/LeaveForm';
import DocumentGenerator from './pages/AdministrativeDocuments/DocumentGenerator';
import DocumentHistory from './pages/AdministrativeDocuments/DocumentHistory';
import DocumentPreview from './pages/AdministrativeDocuments/DocumentPreview';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import Unauthorized from './pages/Unauthorized';

// Styles
import './styles/variables.css';
import './styles/global.css';
import './styles/layout.css';

// ============================================
// LAYOUT PRINCIPAL (Navbar + Sidebar)
// ============================================
const MainLayout = ({ children }) => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ 
        flex: 1, 
        marginLeft: '240px',
        transition: 'margin-left 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh'
      }}>
        <Navbar />
        <main style={{ 
          padding: '24px', 
          backgroundColor: 'var(--bg-primary, #f3f4f6)', 
          minHeight: 'calc(100vh - 72px)',
          flex: 1
        }}>
          {children}
        </main>
      </div>
    </div>
  );
};

// ============================================
// ROUTE PROTÉGÉE
// ============================================
const PrivateRoute = ({ children, allowedRoles = [] }) => {
  const { user, isAuthenticated, loading } = useContext(AuthContext);
  
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div style={{ 
          width: '48px', 
          height: '48px', 
          border: '3px solid #e5e7eb', 
          borderTop: '3px solid #1a3a5c', 
          borderRadius: '50%', 
          animation: 'spin 0.8s linear infinite' 
        }} />
      </div>
    );
  }
  
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  
  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  
  return children;
};

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'var(--bg-card, #ffffff)',
                color: 'var(--text-primary, #1a2a3a)',
                border: '1px solid var(--border-color, #e5e7eb)',
                borderRadius: '8px',
                padding: '12px 16px'
              }
            }}
          />
          <div className="app-container" style={appContainerStyle}>
            <Routes>
              {/* Routes publiques */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/unauthorized" element={<Unauthorized />} />

              {/* Routes protégées avec layout */}
              <Route path="/" element={
                <PrivateRoute>
                  <MainLayout>
                    <Dashboard />
                  </MainLayout>
                </PrivateRoute>
              } />
              
              {/* Routes des employés */}
              <Route path="/employees" element={
                <PrivateRoute allowedRoles={['admin', 'rh']}>
                  <MainLayout>
                    <EmployeeList />
                  </MainLayout>
                </PrivateRoute>
              } />
              
              <Route path="/employees/new" element={
                <PrivateRoute allowedRoles={['admin', 'rh']}>
                  <MainLayout>
                    <EmployeeForm />
                  </MainLayout>
                </PrivateRoute>
              } />
              
              <Route path="/employees/edit/:id" element={
                <PrivateRoute allowedRoles={['admin', 'rh']}>
                  <MainLayout>
                    <EmployeeForm />
                  </MainLayout>
                </PrivateRoute>
              } />
              
              <Route path="/add-employee" element={
                <PrivateRoute allowedRoles={['admin', 'rh']}>
                  <MainLayout>
                    <EmployeeImportExport />
                  </MainLayout>
                </PrivateRoute>
              } />
              
              {/* Routes des congés */}
              <Route path="/leaves" element={
                <PrivateRoute>
                  <MainLayout>
                    <LeaveList />
                  </MainLayout>
                </PrivateRoute>
              } />
              
              <Route path="/leaves/new" element={
                <PrivateRoute allowedRoles={['admin', 'rh', 'directeur']}>
                  <MainLayout>
                    <LeaveForm />
                  </MainLayout>
                </PrivateRoute>
              } />
              
              {/* Routes des documents */}
              <Route path="/certificate" element={
                <PrivateRoute allowedRoles={['admin', 'rh', 'directeur']}>
                  <MainLayout>
                    <DocumentGenerator />
                  </MainLayout>
                </PrivateRoute>
              } />
              
              <Route path="/certificates/history" element={
                <PrivateRoute allowedRoles={['admin', 'rh']}>
                  <MainLayout>
                    <DocumentHistory />
                  </MainLayout>
                </PrivateRoute>
              } />
              
              <Route path="/documents/preview/:id" element={
                <PrivateRoute allowedRoles={['admin', 'rh', 'directeur']}>
                  <MainLayout>
                    <DocumentPreview />
                  </MainLayout>
                </PrivateRoute>
              } />
              
              {/* Routes générales */}
              <Route path="/about" element={
                <PrivateRoute>
                  <MainLayout>
                    <About />
                  </MainLayout>
                </PrivateRoute>
              } />
              
              <Route path="/contact" element={
                <PrivateRoute>
                  <MainLayout>
                    <Contact />
                  </MainLayout>
                </PrivateRoute>
              } />

              {/* 404 */}
              <Route path="/404" element={<NotFound />} />
              <Route path="*" element={<Navigate to="/404" replace />} />
            </Routes>
          </div>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

const appContainerStyle = {
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: 'var(--bg-app, #f4f6f9)',
  color: 'var(--text-main, #333)',
  fontFamily: "'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale'
};

export default App;