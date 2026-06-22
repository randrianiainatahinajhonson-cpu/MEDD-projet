// src/components/dashboard/RecentActivityList.jsx
import React from 'react';

const RecentActivityList = ({ activities, loading }) => {
  // ✅ Vérifier que activities est un tableau
  const activitiesArray = Array.isArray(activities) ? activities : [];
  
  // Si les données sont des objets avec des propriétés spécifiques, les transformer
  const normalizedActivities = activitiesArray.map(item => {
    // Si c'est une demande de congé
    if (item.type === 'leave' || item.leave_request_id) {
      return {
        id: item.id,
        type: 'leave',
        title: `Demande de congé - ${item.employee?.full_name || 'Employé'}`,
        date: item.created_at || item.createdAt || new Date().toISOString(),
        status: item.status || 'pending',
        user: item.employee?.full_name || 'Utilisateur'
      };
    }
    // Si c'est un certificat
    if (item.type === 'certificate' || item.certificate_id) {
      return {
        id: item.id,
        type: 'certificate',
        title: `Certificat généré - ${item.employee?.full_name || 'Employé'}`,
        date: item.created_at || item.createdAt || new Date().toISOString(),
        status: 'completed',
        user: item.employee?.full_name || 'Utilisateur'
      };
    }
    // Sinon, garder l'élément tel quel
    return item;
  });

  if (loading) {
    return (
      <div style={{ padding: '16px', textAlign: 'center' }}>
        <span>⏳ Chargement des activités...</span>
      </div>
    );
  }

  if (normalizedActivities.length === 0) {
    return (
      <div style={{ padding: '16px', textAlign: 'center', color: '#666' }}>
        <span>📭 Aucune activité récente</span>
      </div>
    );
  }

  return (
    <div className="recent-activity-list">
      {normalizedActivities.map((activity) => (
        <div
          key={activity.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '12px 0',
            borderBottom: '1px solid #f0f0f0'
          }}
        >
          <div style={{ fontSize: '20px', marginRight: '12px' }}>
            {activity.type === 'leave' ? '📅' : '📄'}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '14px', fontWeight: '500', color: '#333' }}>
              {activity.title}
            </div>
            <div style={{ fontSize: '12px', color: '#666' }}>
              {activity.user} • {new Date(activity.date).toLocaleDateString('fr-FR')}
            </div>
          </div>
          <div>
            <span style={{
              padding: '4px 12px',
              borderRadius: '12px',
              fontSize: '11px',
              fontWeight: '500',
              backgroundColor: activity.status === 'pending' ? '#fff3cd' : 
                              activity.status === 'validated' ? '#d4edda' : '#e2e3e5',
              color: activity.status === 'pending' ? '#856404' : 
                     activity.status === 'validated' ? '#155724' : '#383d41'
            }}>
              {activity.status === 'pending' ? 'En attente' :
               activity.status === 'validated' ? 'Validé' : activity.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecentActivityList;