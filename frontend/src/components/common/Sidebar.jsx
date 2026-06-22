// src/components/common/Sidebar.jsx
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { path: '/', icon: '📊', label: 'Tableau de bord' },
    { path: '/employees', icon: '👥', label: 'Employés' },
    { path: '/add-employee', icon: '➕', label: 'Ajouter employé' },
    { path: '/leaves', icon: '📅', label: 'Congés' },
    { path: '/certificate', icon: '📄', label: 'Certificats' },
  ];

  return (
    <aside 
      className="sidebar" 
      style={{
        ...styles.sidebar,
        width: collapsed ? '70px' : '240px'
      }}
    >
      {/* Bouton toggle */}
      <button 
        onClick={() => setCollapsed(!collapsed)}
        style={styles.toggleButton}
      >
        {collapsed ? '▶' : '◀'}
      </button>

      {/* Logo */}
      <div style={styles.logoContainer}>
        <span style={styles.logoIcon}>🏛️</span>
        {!collapsed && <span style={styles.logoText}>Gestion MEDD</span>}
      </div>

      {/* Menu */}
      <nav style={styles.nav}>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              ...styles.navItem,
              backgroundColor: isActive ? 'var(--primary-color, #1a3a5c)' : 'transparent',
              color: isActive ? 'white' : 'var(--text-secondary, #4b5563)',
              justifyContent: collapsed ? 'center' : 'flex-start'
            })}
          >
            <span style={styles.navIcon}>{item.icon}</span>
            {!collapsed && <span style={styles.navLabel}>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div style={styles.footer}>
          <span style={styles.version}>Version 2.0</span>
        </div>
      )}
    </aside>
  );
};

const styles = {
  sidebar: {
    height: '100vh',
    backgroundColor: 'var(--bg-sidebar, #ffffff)',
    borderRight: '1px solid var(--border-color, #e5e7eb)',
    display: 'flex',
    flexDirection: 'column',
    padding: '16px 12px',
    transition: 'width 0.3s ease',
    position: 'fixed',
    top: 0,
    left: 0,
    zIndex: 99,
    overflow: 'hidden'
  },
  toggleButton: {
    background: 'var(--bg-secondary, #f3f4f6)',
    border: '1px solid var(--border-color, #e5e7eb)',
    borderRadius: '6px',
    padding: '4px 8px',
    cursor: 'pointer',
    fontSize: '12px',
    alignSelf: 'flex-end',
    marginBottom: '12px'
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '12px 8px',
    marginBottom: '24px',
    borderBottom: '1px solid var(--border-color, #e5e7eb)'
  },
  logoIcon: {
    fontSize: '28px'
  },
  logoText: {
    fontSize: '16px',
    fontWeight: '700',
    color: 'var(--text-primary, #1a2a3a)',
    whiteSpace: 'nowrap'
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    flex: 1
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 14px',
    borderRadius: '8px',
    textDecoration: 'none',
    transition: 'all 0.2s',
    fontSize: '14px',
    fontWeight: '500'
  },
  navIcon: {
    fontSize: '18px',
    minWidth: '28px'
  },
  navLabel: {
    whiteSpace: 'nowrap'
  },
  footer: {
    padding: '12px 8px',
    borderTop: '1px solid var(--border-color, #e5e7eb)',
    textAlign: 'center'
  },
  version: {
    fontSize: '11px',
    color: 'var(--text-muted, #6b7280)'
  }
};

export default Sidebar;