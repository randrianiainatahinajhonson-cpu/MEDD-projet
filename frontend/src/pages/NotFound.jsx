// src/pages/NotFound.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth'; // ✅ Utiliser useAuth

const NotFound = () => {
  const navigate = useNavigate();
  const { user } = useAuth(); // ✅ Plus besoin de useContext

  const handleGoHome = () => navigate('/');
  const handleGoBack = () => navigate(-1);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-primary, #f3f4f6)', padding: '20px', fontFamily: '"Segoe UI", "Roboto", sans-serif' }}>
      <div style={{ backgroundColor: 'var(--bg-card, #ffffff)', padding: '48px 40px', borderRadius: '16px', maxWidth: '500px', width: '100%', textAlign: 'center', boxShadow: '0 25px 60px rgba(0,0,0,0.1)' }}>
        <div style={{ fontSize: '80px', marginBottom: '20px', lineHeight: 1 }}>🔍</div>
        <h1 style={{ fontSize: '48px', fontWeight: '800', color: '#1a3a5c', margin: '0 0 8px 0', letterSpacing: '-2px' }}>404</h1>
        <h2 style={{ fontSize: '20px', fontWeight: '600', color: 'var(--text-primary, #1a2a3a)', margin: '0 0 12px 0' }}>Page non trouvée</h2>
        <p style={{ fontSize: '14px', color: 'var(--text-muted, #6b7280)', margin: '0 0 28px 0', lineHeight: '1.6' }}>
          La page que vous recherchez n'existe pas ou a été déplacée. Vérifiez l'URL ou retournez à l'accueil.
        </p>

        {user && (
          <div style={{ padding: '12px 16px', backgroundColor: 'var(--bg-secondary, #f8f9fa)', borderRadius: '8px', marginBottom: '24px', fontSize: '13px', color: 'var(--text-secondary, #4b5563)' }}>
            👤 Connecté en tant que : <strong>{user.email}</strong>
            <span style={{ marginLeft: '8px', padding: '2px 10px', backgroundColor: '#1a3a5c', color: 'white', borderRadius: '12px', fontSize: '11px' }}>{user.role}</span>
          </div>
        )}

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={handleGoHome} style={{ padding: '12px 28px', backgroundColor: '#1a3a5c', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseEnter={(e) => { e.target.style.backgroundColor = '#2a5298'; e.target.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={(e) => { e.target.style.backgroundColor = '#1a3a5c'; e.target.style.transform = 'translateY(0)'; }}>
            🏠 Accueil
          </button>
          <button onClick={handleGoBack} style={{ padding: '12px 28px', backgroundColor: 'transparent', color: 'var(--text-primary, #1a2a3a)', border: '2px solid var(--border-color, #e5e7eb)', borderRadius: '8px', fontSize: '15px', fontWeight: '500', cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseEnter={(e) => { e.target.style.backgroundColor = 'var(--bg-secondary, #f3f4f6)'; }}
            onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; }}>
            ↩️ Retour
          </button>
        </div>

        {user && (
          <div style={{ marginTop: '20px' }}>
            <a href="/dashboard" style={{ fontSize: '13px', color: '#1a3a5c', textDecoration: 'none' }}>📊 Aller au tableau de bord</a>
          </div>
        )}

        <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid var(--border-color, #e5e7eb)', fontSize: '11px', color: '#9ca3af' }}>
          © {new Date().getFullYear()} MEDD - Ministère de l'Environnement
        </div>
      </div>
    </div>
  );
};

export default NotFound;