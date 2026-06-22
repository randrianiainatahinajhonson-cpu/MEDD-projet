import React from 'react';

const StatCard = ({ title, value, icon, loading, color = '#2e7d32' }) => {
  return (
    <div 
      className="stat-card" 
      style={{
        backgroundColor: 'var(--bg-card, #ffffff)',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderLeft: `5px solid ${color}`,
        flex: '1',
        minWidth: '220px'
      }}
    >
      <div className="stat-card-info">
        <h4 style={{ margin: '0 0 8px 0', color: '#888', fontSize: '14px', fontWeight: '500', textTransform: 'uppercase' }}>
          {title}
        </h4>
        <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-main, #333)' }}>
          {loading ? (
            <span style={{ fontSize: '16px', color: '#aaa', fontWeight: 'normal' }}>Chargement...</span>
          ) : (
            value ?? 0
          )}
        </div>
      </div>
      <div className="stat-card-icon" style={{ fontSize: '32px', color: color, opacity: 0.8 }}>
        {icon}
      </div>
    </div>
  );
};

export default StatCard;