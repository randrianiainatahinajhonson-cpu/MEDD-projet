import React from 'react';
import { useTheme } from '../../context/ThemeContext';

/**
 * Layout structurel enveloppant les formulaires d'authentification (Login / Signin)
 */
const AuthLayout = ({ children }) => {
  const { isDarkMode } = useTheme();

  return (
    <div 
      className="auth-layout-wrapper" 
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'var(--bg-app, #f4f6f9)',
        padding: '20px',
        boxSizing: 'border-box',
        transition: 'background-color 0.3s ease'
      }}
    >
      <div 
        className="auth-card" 
        style={{
          backgroundColor: 'var(--bg-card, #ffffff)',
          width: '100%',
          maxWidth: '420px',
          padding: '35px 30px',
          borderRadius: '10px',
          boxShadow: isDarkMode ? '0 4px 20px rgba(0,0,0,0.5)' : '0 4px 15px rgba(0,0,0,0.06)',
          border: '1px solid var(--border-color, #e0e0e0)',
          boxSizing: 'border-box'
        }}
      >
        {/* En-tête Institutionnel du MEDD */}
        <div style={{ textAlign: 'center', marginBottom: '25px' }}>
          <div style={{ fontSize: '36px', marginBottom: '8px' }}>🌿</div>
          <h2 style={{ margin: '0 0 5px 0', fontSize: '20px', fontWeight: '700', color: 'var(--text-main)' }}>
            MEDD — Gestion RH
          </h2>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
            Ministère de l'Environnement et du Développement Durable
          </p>
        </div>

        {/* Injection des formulaires enfants (Login.jsx ou Register.jsx) */}
        {children}

        {/* Pied de page confidentiel */}
        <div style={{ textAlign: 'center', marginTop: '25px', fontSize: '11px', color: 'var(--text-light)' }}>
          Plateforme Numérique de Gestion des Actes Administratifs • Nanisana
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;