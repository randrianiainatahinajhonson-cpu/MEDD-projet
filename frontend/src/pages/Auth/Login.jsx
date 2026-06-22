// src/pages/Auth/Login.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await login(email, password);
      
      if (result?.success) {
        window.location.href = '/';
      } else {
        setError(result?.message || 'Email ou mot de passe incorrect');
      }
    } catch (error) {
      console.error('❌ Erreur de connexion:', error);
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #0f1a2e 0%, #1a3a5c 50%, #1e4d6e 100%)',
      fontFamily: '"Segoe UI", "Roboto", "Helvetica Neue", sans-serif'
    }}>
      <div style={{
        background: 'white',
        padding: '48px 40px',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '420px',
        boxShadow: '0 25px 60px rgba(0,0,0,0.3)'
      }}>
        {/* ===== HEADER ===== */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #1a3a5c 0%, #2a5298 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
            fontSize: '32px'
          }}>
            🏛️
          </div>
          <h1 style={{
            margin: 0,
            fontSize: '22px',
            fontWeight: '700',
            color: '#1a2a3a',
            letterSpacing: '-0.5px'
          }}>
            Gestion Administrative
          </h1>
          <p style={{
            margin: '6px 0 0',
            fontSize: '14px',
            color: '#6b7a8a'
          }}>
            Ministère de l'Environnement et du Développement Durable
          </p>
        </div>

        {/* ===== MESSAGE D'ERREUR ===== */}
        {error && (
          <div style={{
            backgroundColor: '#fef2f2',
            color: '#dc2626',
            padding: '12px 16px',
            borderRadius: '8px',
            marginBottom: '20px',
            fontSize: '14px',
            border: '1px solid #fecaca'
          }}>
            {error}
          </div>
        )}

        {/* ===== FORMULAIRE ===== */}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '18px' }}>
            <label style={{
              display: 'block',
              marginBottom: '6px',
              fontSize: '13px',
              fontWeight: '600',
              color: '#374151'
            }}>
              Adresse email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nom.prenom@medd.gov"
              style={{
                width: '100%',
                padding: '12px 14px',
                border: '1.5px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '14px',
                transition: 'border-color 0.2s, box-shadow 0.2s',
                boxSizing: 'border-box',
                outline: 'none'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#1a3a5c';
                e.target.style.boxShadow = '0 0 0 3px rgba(26, 58, 92, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }}
              required
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '6px'
            }}>
              <label style={{
                fontSize: '13px',
                fontWeight: '600',
                color: '#374151'
              }}>
                Mot de passe
              </label>
              <Link
                to="/forgot-password"
                style={{
                  fontSize: '12px',
                  color: '#1a3a5c',
                  textDecoration: 'none',
                  fontWeight: '500'
                }}
              >
                Mot de passe oublié ?
              </Link>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                width: '100%',
                padding: '12px 14px',
                border: '1.5px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '14px',
                transition: 'border-color 0.2s, box-shadow 0.2s',
                boxSizing: 'border-box',
                outline: 'none'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#1a3a5c';
                e.target.style.boxShadow = '0 0 0 3px rgba(26, 58, 92, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }}
              required
            />
          </div>

          {/* ===== BOUTON DE CONNEXION ===== */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px',
              background: 'linear-gradient(135deg, #1a3a5c 0%, #2a5298 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '15px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'opacity 0.2s, transform 0.2s'
            }}
            onMouseEnter={(e) => {
              e.target.style.opacity = '0.9';
              e.target.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.opacity = '1';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            {loading ? 'Connexion en cours...' : 'Se connecter'}
          </button>
        </form>

        {/* ===== LIEN INSCRIPTION ===== */}
        <div style={{
          marginTop: '24px',
          textAlign: 'center',
          paddingTop: '20px',
          borderTop: '1px solid #e5e7eb'
        }}>
          <span style={{ fontSize: '14px', color: '#6b7280' }}>
            Vous n'avez pas de compte ?
          </span>
          {' '}
          <Link
            to="/register"
            style={{
              fontSize: '14px',
              fontWeight: '600',
              color: '#1a3a5c',
              textDecoration: 'none'
            }}
          >
            Créer un compte
          </Link>
        </div>

        {/* ===== FOOTER ===== */}
        <div style={{
          marginTop: '24px',
          textAlign: 'center',
          fontSize: '11px',
          color: '#9ca3af'
        }}>
          © {new Date().getFullYear()} MEDD - Ministère de l'Environnement
        </div>
      </div>
    </div>
  );
};

export default Login;