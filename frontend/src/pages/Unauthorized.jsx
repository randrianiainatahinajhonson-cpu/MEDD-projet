// src/pages/Unauthorized.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth'; // ✅ Utiliser useAuth

const Unauthorized = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth(); // ✅ Plus besoin de useContext

  const handleGoHome = () => navigate('/');
  const handleGoBack = () => navigate(-1);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-primary, #f3f4f6)', padding: '20px', fontFamily: '"Segoe UI", "Roboto", sans-serif' }}>
      <div style={{ backgroundColor: 'var(--bg-card, #ffffff)', padding: '48px 40px', borderRadius: '16px', maxWidth: '500px', width: '100%', textAlign: 'center', boxShadow: '0 25px 60px rgba(0,0,0,0.1)' }}>
        <div style={{ fontSize: '80px', marginBottom: '20px', lineHeight: 1 }}>🛑</div>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#dc2626', margin: '0 0 8px 0' }}>Accès Non Autorisé</h1>
        <h2 style={{ fontSize: '16px', fontWeight: '500', color: 'var(--text-secondary, #4b5563)', margin: '0 0 12px 0' }}>Vous n'avez pas les permissions nécessaires</h2>
        <p style={{ fontSize: '14px', color: 'var(--text-muted, #6b7280)', margin: '0 0 24px 0', lineHeight: '1.6' }}>
          Vos privilèges de session actuels ne vous permettent pas d'accéder à cette zone ou de générer ces actes administratifs confidentiels du Ministère.
        </p>

        {user && (
          <div style={{ padding: '12px 16px', backgroundColor: 'var(--bg-secondary, #f8f9fa)', borderRadius: '8px', marginBottom: '24px', fontSize: '13px', color: 'var(--text-secondary, #4b5563)' }}>
            <div>👤 <strong>{user.email}</strong></div>
            <div style={{ marginTop: '4px' }}>
              Rôle actuel : 
              <span style={{ marginLeft: '8px', padding: '2px 12px', backgroundColor: '#1a3a5c', color: 'white', borderRadius: '12px', fontSize: '11px', textTransform: 'uppercase' }}>{user.role}</span>
            </div>
            <div style={{ marginTop: '4px', fontSize: '12px', color: '#9ca3af' }}>ID: {user.id}</div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={handleGoHome} style={{ padding: '12px 28px', backgroundColor: '#1a3a5c', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseEnter={(e) => { e.target.style.backgroundColor = '#2a5298'; e.target.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={(e) => { e.target.style.backgroundColor = '#1a3a5c'; e.target.style.transform = 'translateY(0)'; }}>
            🏠 Retour au Tableau de Bord
          </button>
          <button onClick={handleGoBack} style={{ padding: '12px 28px', backgroundColor: 'transparent', color: 'var(--text-primary, #1a2a3a)', border: '2px solid var(--border-color, #e5e7eb)', borderRadius: '8px', fontSize: '15px', fontWeight: '500', cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseEnter={(e) => { e.target.style.backgroundColor = 'var(--bg-secondary, #f3f4f6)'; }}
            onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; }}>
            ↩️ Page précédente
          </button>
        </div>

        {user && (
          <div style={{ marginTop: '20px' }}>
            <button onClick={handleLogout} style={{ fontSize: '13px', color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
              🔓 Se déconnecter et réessayer
            </button>
          </div>
        )}

        <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid var(--border-color, #e5e7eb)', fontSize: '11px', color: '#9ca3af' }}>
          © {new Date().getFullYear()} MEDD - Ministère de l'Environnement
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;