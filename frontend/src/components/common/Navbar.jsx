// frontend/src/components/common/Navbar.jsx
import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { AuthContext } from '../../context/AuthContext';

const Navbar = () => {
  const { isDarkMode, toggleTheme } = useTheme(); // ✅ Utiliser isDarkMode
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar" style={styles.navbar}>
      {/* Logo */}
      <div style={styles.navbarLeft}>
        <h1 style={styles.logo}>🏛️ MEDD</h1>
      </div>

      {/* Liens de navigation */}
      <div style={styles.navbarCenter}>
        <Link to="/" style={styles.navLink}>Accueil</Link>
        <Link to="/about" style={styles.navLink}>À propos</Link>
        <Link to="/contact" style={styles.navLink}>Contact</Link>
      </div>

      {/* Actions */}
      <div style={styles.navbarRight}>
        {/* ✅ Bouton mode sombre/clair avec le bon état */}
        <button
          onClick={toggleTheme}
          style={{
            ...styles.themeButton,
            backgroundColor: isDarkMode ? '#2a3a5a' : 'var(--bg-secondary, #f3f4f6)',
            color: isDarkMode ? '#ffffff' : 'var(--text-primary, #1a2a3a)'
          }}
          title={isDarkMode ? 'Mode clair' : 'Mode sombre'}
        >
          {isDarkMode ? '☀️' : '🌙'}
          <span style={{ marginLeft: '4px', fontSize: '12px' }}>
            {isDarkMode ? 'Clair' : 'Sombre'}
          </span>
        </button>

        {/* Infos utilisateur */}
        <div style={styles.userInfo}>
          <span style={styles.userName}>{user?.email || 'Utilisateur'}</span>
          <span style={styles.userRole}>{user?.role || 'user'}</span>
        </div>

        {/* Déconnexion */}
        <button onClick={handleLogout} style={styles.logoutButton}>
          Déconnexion
        </button>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 30px',
    backgroundColor: 'var(--bg-navbar, #ffffff)',
    borderBottom: '1px solid var(--border-color, #e5e7eb)',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    position: 'sticky',
    top: 0,
    zIndex: 100
  },
  navbarLeft: {
    display: 'flex',
    alignItems: 'center'
  },
  logo: {
    fontSize: '18px',
    fontWeight: '700',
    color: 'var(--text-primary, #1a2a3a)',
    margin: 0
  },
  navbarCenter: {
    display: 'flex',
    gap: '24px',
    alignItems: 'center'
  },
  navLink: {
    color: 'var(--text-secondary, #4b5563)',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '500',
    padding: '6px 12px',
    borderRadius: '6px',
    transition: 'all 0.2s'
  },
  navbarRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  themeButton: {
    background: 'var(--bg-secondary, #f3f4f6)',
    border: '1px solid var(--border-color, #e5e7eb)',
    borderRadius: '8px',
    padding: '8px 14px',
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: '4px'
  },
  userInfo: {
    textAlign: 'right'
  },
  userName: {
    display: 'block',
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--text-primary, #1a2a3a)'
  },
  userRole: {
    display: 'block',
    fontSize: '11px',
    color: 'var(--text-muted, #6b7280)',
    textTransform: 'uppercase'
  },
  logoutButton: {
    background: 'var(--danger-color, #dc2626)',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '500',
    transition: 'all 0.2s'
  }
};

export default Navbar;