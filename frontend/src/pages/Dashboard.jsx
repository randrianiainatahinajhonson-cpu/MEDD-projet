// src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth'; // ✅ Utiliser useAuth
import dashboardService from '../services/dashboardService';
import notificationService from '../services/notificationService';
import StatCard from '../components/dashboard/StatCard';
import RecentActivityList from '../components/dashboard/RecentActivityList';

const Dashboard = () => {
  const { user } = useAuth(); // ✅ Plus besoin de useContext
  const [stats, setStats] = useState({
    totalEmployees: 0,
    pendingLeaves: 0,
    generatedDocuments: 0,
    validatedLeaves: 0
  });
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('🔄 Chargement des données du dashboard...');
      
      const [statsData, activitiesData] = await Promise.all([
        dashboardService.getStats(),
        dashboardService.getActivities()
      ]);
      
      console.log('✅ Données chargées:', { statsData, activitiesData });
      
      setStats({
        totalEmployees: statsData?.totalEmployees || 0,
        pendingLeaves: statsData?.pendingLeaves || 0,
        generatedDocuments: statsData?.generatedDocuments || 0,
        validatedLeaves: statsData?.validatedLeaves || 0
      });
      
      setActivities(activitiesData || []);
    } catch (error) {
      console.error('❌ Erreur de chargement:', error);
      setError('Impossible de charger les données du dashboard');
      notificationService.error('Impossible de synchroniser les indicateurs du Tableau de bord.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
    const interval = setInterval(loadDashboardData, 60000);
    return () => clearInterval(interval);
  }, []);

  if (loading && !stats.totalEmployees) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <div style={{ fontSize: '24px', marginBottom: '16px' }}>⏳</div>
        <p>Chargement du tableau de bord...</p>
      </div>
    );
  }

  if (error && !stats.totalEmployees) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
        <h3>Impossible de charger le tableau de bord</h3>
        <p style={{ color: '#666' }}>{error}</p>
        <button 
          onClick={loadDashboardData}
          style={{
            marginTop: '16px',
            padding: '10px 24px',
            backgroundColor: '#1a3a5c',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          🔄 Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard-page" style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <div className="dashboard-welcome" style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', margin: '0 0 4px 0', color: 'var(--text-main, #333)' }}>
          Tableau de bord statistique
        </h1>
        <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>
          Ministère de l'Environnement et du Développement Durable (MEDD) — Session : <strong>{user?.username || user?.email}</strong> ({user?.role?.toUpperCase()})
        </p>
      </div>

      <div className="stats-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginBottom: '40px' }}>
        <StatCard title="Personnel Total" value={stats.totalEmployees} icon="👥" loading={loading} color="#2e7d32" />
        <StatCard title="Demandes de congé en attente" value={stats.pendingLeaves} icon="⏳" loading={loading} color="#f57c00" />
        <StatCard title="Documents administratifs émis" value={stats.generatedDocuments} icon="📄" loading={loading} color="#0288d1" />
        <StatCard title="Congés validés" value={stats.validatedLeaves} icon="✅" loading={loading} color="#7b1fa2" />
      </div>

      <div className="dashboard-content-layout" style={{ display: 'grid', gridTemplateColumns: 'window.innerWidth > 900 ? "2fr 1fr" : "1fr"', gap: '30px' }}>
        <div className="dashboard-card-panel" style={{ backgroundColor: 'var(--bg-card, #ffffff)', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ margin: '0', fontSize: '18px', fontWeight: '600', color: 'var(--text-main, #333)' }}>Activités récentes</h3>
            <button onClick={loadDashboardData} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px' }} title="Actualiser">🔄</button>
          </div>
          <RecentActivityList activities={activities} loading={loading} />
        </div>

        <div className="dashboard-card-panel" style={{ backgroundColor: 'var(--bg-card, #ffffff)', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', height: 'fit-content' }}>
          <h3 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '600', color: 'var(--text-main, #333)' }}>Actions rapides</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <a href="/certificate" style={actionLinkStyle}>📄 Générer une pièce administrative</a>
            <a href="/leaves/new" style={actionLinkStyle}>✍️ Soumettre une demande de congé</a>
            {(user?.role === 'rh' || user?.role === 'admin') && (
              <a href="/leaves" style={{...actionLinkStyle, backgroundColor: '#e8f5e9', color: '#2e7d32'}}>💼 Traiter les Validations RH</a>
            )}
            {(user?.role === 'directeur' || user?.role === 'admin') && (
              <a href="/leaves" style={{...actionLinkStyle, backgroundColor: '#e1f5fe', color: '#0288d1'}}>✒️ Signer les Validations Directeur</a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const actionLinkStyle = {
  display: 'block',
  padding: '12px 16px',
  backgroundColor: '#f5f5f5',
  color: '#333',
  textDecoration: 'none',
  borderRadius: '6px',
  fontSize: '14px',
  fontWeight: '500',
  transition: 'background-color 0.2s',
  textAlign: 'center',
  boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
};

export default Dashboard;