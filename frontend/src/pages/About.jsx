// src/pages/About.jsx
import React from 'react';
import { useAuth } from '../hooks/useAuth'; // ✅ Utiliser useAuth

const About = () => {
  const { user } = useAuth(); // ✅ Plus besoin de useContext

  return (
    <div style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-primary, #1a2a3a)', margin: '0 0 8px 0' }}>
          À propos du système
        </h1>
        <p style={{ margin: 0, color: 'var(--text-muted, #6b7280)', fontSize: '15px' }}>
          Ministère de l'Environnement et du Développement Durable (MEDD)
        </p>
      </div>

      <div style={{ backgroundColor: 'var(--bg-card, #ffffff)', padding: '32px', borderRadius: '12px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span style={{ fontSize: '28px' }}>🏛️</span>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: 'var(--text-primary, #1a2a3a)', margin: 0 }}>
              Présentation du système
            </h2>
          </div>
          <p style={{ fontSize: '15px', lineHeight: '1.8', color: 'var(--text-secondary, #4b5563)', margin: 0 }}>
            Le système de gestion administrative du MEDD est une plateforme moderne conçue pour automatiser et simplifier la gestion des ressources humaines au sein du Ministère de l'Environnement et du Développement Durable.
          </p>
        </div>

        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span style={{ fontSize: '28px' }}>⚙️</span>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: 'var(--text-primary, #1a2a3a)', margin: 0 }}>
              Fonctionnalités principales
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
            <div style={{ padding: '16px', backgroundColor: 'var(--bg-secondary, #f8f9fa)', borderRadius: '8px', borderLeft: '4px solid #1a3a5c' }}>
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>👥</div>
              <h4 style={{ margin: '0 0 4px 0', color: 'var(--text-primary, #1a2a3a)' }}>Gestion des employés</h4>
              <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted, #6b7280)' }}>Ajout, modification et suivi du personnel</p>
            </div>
            <div style={{ padding: '16px', backgroundColor: 'var(--bg-secondary, #f8f9fa)', borderRadius: '8px', borderLeft: '4px solid #10b981' }}>
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>📄</div>
              <h4 style={{ margin: '0 0 4px 0', color: 'var(--text-primary, #1a2a3a)' }}>Certificats administratifs</h4>
              <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted, #6b7280)' }}>Génération automatique des documents officiels</p>
            </div>
            <div style={{ padding: '16px', backgroundColor: 'var(--bg-secondary, #f8f9fa)', borderRadius: '8px', borderLeft: '4px solid #f59e0b' }}>
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>📅</div>
              <h4 style={{ margin: '0 0 4px 0', color: 'var(--text-primary, #1a2a3a)' }}>Gestion des congés</h4>
              <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted, #6b7280)' }}>Demandes, approbations et suivi des congés</p>
            </div>
            <div style={{ padding: '16px', backgroundColor: 'var(--bg-secondary, #f8f9fa)', borderRadius: '8px', borderLeft: '4px solid #8b5cf6' }}>
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>📊</div>
              <h4 style={{ margin: '0 0 4px 0', color: 'var(--text-primary, #1a2a3a)' }}>Tableau de bord</h4>
              <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted, #6b7280)' }}>Statistiques et indicateurs en temps réel</p>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span style={{ fontSize: '28px' }}>🛠️</span>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: 'var(--text-primary, #1a2a3a)', margin: 0 }}>
              Technologies utilisées
            </h2>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <span style={techBadgeStyle}>⚛️ React.js</span>
            <span style={techBadgeStyle}>🚀 Node.js</span>
            <span style={techBadgeStyle}>🛣️ Express.js</span>
            <span style={techBadgeStyle}>🗄️ MySQL</span>
            <span style={techBadgeStyle}>📦 Sequelize</span>
            <span style={techBadgeStyle}>🎨 HTML/CSS</span>
          </div>
        </div>

        <div style={{ paddingTop: '20px', borderTop: '1px solid var(--border-color, #e5e7eb)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted, #6b7280)' }}>Version <strong>2.0</strong></p>
            <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--text-muted, #6b7280)' }}>© {new Date().getFullYear()} MEDD - Ministère de l'Environnement</p>
          </div>
          {user && (
            <div style={{ padding: '8px 16px', backgroundColor: 'var(--bg-secondary, #f3f4f6)', borderRadius: '8px', fontSize: '13px', color: 'var(--text-secondary, #4b5563)' }}>
              👤 {user.email} ({user.role})
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const techBadgeStyle = {
  padding: '6px 14px',
  backgroundColor: 'var(--bg-secondary, #f3f4f6)',
  borderRadius: '20px',
  fontSize: '13px',
  color: 'var(--text-primary, #1a2a3a)',
  border: '1px solid var(--border-color, #e5e7eb)'
};

export default About;