import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
// CORRECTION : Remonter de deux niveaux (../../) pour atteindre src/context/
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
// Si vous avez useNotification, corrigez aussi le chemin
import { useNotification } from '../../hooks/useNotification';

const MainLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  // const notification = useNotification();

  // Déconnexion de la session et nettoyage des jetons
  const handleLogout = () => {
    logout();
    // notification.info("Session clôturée avec succès.");
    navigate('/login');
  };

  // Fonction utilitaire pour surligner le lien actif dans la Sidebar
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <div className="main-app-layout">
      
      {/* ================= BARRE LATÉRALE DE NAVIGATION (SIDEBAR) ================= */}
      <aside className="sidebar-wrapper">
        <div className="sidebar-header">
          <div style={{ fontSize: '28px', marginBottom: '4px' }}>🌿</div>
          <h3 style={{ margin: 0, fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>
            MEDD RH
          </h3>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Espace Applicatif</span>
        </div>

        <ul className="sidebar-menu">
          <li className="sidebar-item">
            <Link to="/dashboard" className={`sidebar-link ${isActive('/dashboard')}`}>
              📊 Tableau de bord
            </Link>
          </li>

          {/* SECTION RÉSERVÉE AUX GESTIONNAIRES RH ET ADMINISTRATEURS */}
          {(user?.role === 'rh' || user?.role === 'admin') && (
            <>
              <li style={sectionTitleStyle}>Gestion Personnel</li>
              <li className="sidebar-item">
                <Link to="/employees" className={`sidebar-link ${isActive('/employees')}`}>
                  👥 Liste des agents
                </Link>
              </li>
              
              <li style={sectionTitleStyle}>Actes Administratifs</li>
              <li className="sidebar-item">
                <Link to="/documents/generate" className={`sidebar-link ${isActive('/documents/generate')}`}>
                  ⚙️ Émettre une pièce
                </Link>
              </li>
              <li className="sidebar-item">
                <Link to="/documents/history" className={`sidebar-link ${isActive('/documents/history')}`}>
                  📜 Archives & Historique
                </Link>
              </li>
            </>
          )}

          {/* WORKFLOWS DES CONGÉS (Visibles par tous, filtrés par rôles à l'intérieur) */}
          <li style={sectionTitleStyle}>Flux & Demandes</li>
          <li className="sidebar-item">
            <Link to="/leaves" className={`sidebar-link ${isActive('/leaves')}`}>
              📅 Demandes de congés
            </Link>
          </li>

          {/* ACCÈS VALIDATIONS FILTRÉS PAR RÔLES MINISTÉRIELS */}
          {(user?.role === 'rh' || user?.role === 'admin') && (
            <li className="sidebar-item">
              <Link to="/approvals/rh" className={`sidebar-link ${isActive('/approvals/rh')}`}>
                ✍️ Visas RH Premier Niveau
              </Link>
            </li>
          )}

          {(user?.role === 'directeur' || user?.role === 'admin') && (
            <li className="sidebar-item">
              <Link to="/approvals/director" className={`sidebar-link ${isActive('/approvals/director')}`}>
                🖋️ Signatures Direction
              </Link>
            </li>
          )}
        </ul>
      </aside>

      {/* ================= ZONE DE DROITE : NAVBAR + CONTENU DE PAGE ================= */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        
        {/* BANDEAU SUPÉRIEUR (NAVBAR OBLIGATOIRE) */}
        <header className="navbar-main">
          <div className="navbar-inner-container">
            
            {/* Menu Informationnel statique demandé par la charte */}
            <div className="navbar-brand-title" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              <span style={{ fontWeight: '700', marginRight: '10px' }}>Nanisana Centric</span>
              <Link to="/dashboard" style={navLinkStaticStyle}>Accueil</Link>
              <span style={navLinkStaticStyle} onClick={() => alert("Gestion RH MEDD v2.0.0 - Module d'automatisation.")}>À propos</span>
              <span style={navLinkStaticStyle} onClick={() => alert("Contact technique : support.it@environnement.gov.mg")}>Contact</span>
            </div>

            {/* Actions de session et thémisation */}
            <div className="navbar-actions-group">
              
              {/* Bouton Thème Sombre / Clair */}
              <button 
                className="navbar-action-btn" 
                onClick={toggleTheme}
                title="Basculer le mode d'affichage"
                style={{ fontSize: '15px' }}
              >
                {isDarkMode ? '☀️ Mode Clair' : '🌙 Mode Sombre'}
              </button>

              {/* Badge d'identité de l'utilisateur connecté */}
              <div style={userBadgeStyle}>
                <span style={{ fontWeight: '600' }}>{user?.name || user?.username || 'Utilisateur'}</span>
                <span style={roleBadgeStyle(user?.role)}>
                  {user?.role?.toUpperCase() || 'AGENT'}
                </span>
              </div>

              {/* Action d'effacement de session */}
              <button 
                onClick={handleLogout}
                className="navbar-action-btn"
                style={{ color: 'var(--danger-color)', fontWeight: '600', fontSize: '13.5px' }}
              >
                🚪 Déconnexion
              </button>
            </div>

          </div>
        </header>

        {/* ZONE DE RENDU DYNAMIQUE DES PAGES ENFANTS (DÉPLOYÉ PAR LE ROUTEUR) */}
        <main className="main-content-viewport">
          <Outlet />
        </main>
      </div>

    </div>
  );
};

// Styles en ligne complémentaires pour la mise en propreté
const sectionTitleStyle = {
  padding: '14px 16px 6px 16px',
  fontSize: '11px',
  fontWeight: '700',
  textTransform: 'uppercase',
  letterSpacing: '0.8px',
  color: 'var(--text-light)',
  listStyle: 'none'
};

const navLinkStaticStyle = {
  fontSize: '13px',
  color: 'var(--text-muted)',
  textDecoration: 'none',
  cursor: 'pointer'
};

const userBadgeStyle = {
  display: 'inline-block',
  verticalAlign: 'middle',
  lineHeight: 'initial',
  textAlign: 'right',
  marginLeft: '15px',
  paddingRight: '15px',
  borderRight: '1px solid var(--border-color)'
};

const roleBadgeStyle = (role) => {
  let bgColor = '#607d8b';
  if (role === 'admin') bgColor = '#7b1fa2';
  if (role === 'rh') bgColor = 'var(--primary-color)';
  if (role === 'directeur') bgColor = '#e65100';

  return {
    display: 'block',
    fontSize: '9.5px',
    fontWeight: '800',
    color: '#fff',
    backgroundColor: bgColor,
    padding: '2px 6px',
    borderRadius: '4px',
    marginTop: '2px',
    textAlign: 'center'
  };
};

export default MainLayout;