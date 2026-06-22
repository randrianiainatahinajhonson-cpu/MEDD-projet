// frontend/src/pages/LeaveRequests/LeaveList.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import leaveService from '../../services/leaveService';
import documentService from '../../services/documentService';
import notificationService from '../../services/notificationService';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const LeaveList = () => {
  const navigate = useNavigate();
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [generating, setGenerating] = useState(null); // Pour suivre quel document est en cours

  const fetchLeaves = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await leaveService.getLeaveRequests();
      
      if (response && response.data && Array.isArray(response.data)) {
        setLeaves(response.data);
      } else if (Array.isArray(response)) {
        setLeaves(response);
      } else {
        console.warn('⚠️ Structure de réponse inattendue:', response);
        setLeaves([]);
      }
    } catch (err) {
      console.error('❌ Erreur fetchLeaves:', err);
      setError('Impossible de charger les demandes de congé');
      notificationService.error("Erreur lors de la récupération des congés.");
      setLeaves([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchLeaves(); }, []);

// Dans handleGenerateCertificate, remplacer notificationService.warning par notificationService.info
const handleGenerateCertificate = async (employeeId, leaveId) => {
  if (generating === leaveId) return;
  
  try {
    setGenerating(leaveId);
    notificationService.info("Génération du document officiel de décision...");
    
    const doc = await documentService.generateDocument(
      employeeId, 
      'VALIDATION_CONGE', 
      { leave_id: leaveId }
    );
    
    console.log('📄 Document généré:', doc);
    
    if (doc && doc.id) {
      notificationService.success("Document généré avec succès !");
      navigate(`/documents/preview/${doc.id}`);
    } else {
      // ✅ Utiliser info au lieu de warning
      notificationService.info("Document généré mais redirection vers l'historique.");
      navigate('/certificates/history');
    }
    
  } catch (error) {
    console.error('❌ Erreur génération document:', error);
    const errorMessage = error.response?.data?.message || error.message || "Erreur de création du document.";
    notificationService.error(`Erreur: ${errorMessage}`);
  } finally {
    setGenerating(null);
  }
};

  const getStatusBadge = (status) => {
    const mapping = {
      'pending': { label: 'En attente RH', color: '#f57c00', bg: '#fff3e0' },
      'approved_by_rh': { label: 'Approuvé RH', color: '#0288d1', bg: '#e1f5fe' },
      'approved_by_director': { label: 'Approuvé Directeur', color: '#7b1fa2', bg: '#f3e5f5' },
      'validated': { label: 'Validé Finalisé', color: '#2e7d32', bg: '#e8f5e9' },
      'rejected': { label: 'Rejeté', color: '#d32f2f', bg: '#ffebee' },
      'cancelled': { label: 'Annulé', color: '#757575', bg: '#f5f5f5' }
    };
    const current = mapping[status] || { label: status, color: '#333', bg: '#eee' };
    return <span style={{ padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: '600', color: current.color, backgroundColor: current.bg }}>{current.label}</span>;
  };

  if (loading) return <LoadingSpinner message="Mise à jour des dossiers de congés..." />;

  if (error) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
        <h3>Erreur de chargement</h3>
        <p style={{ color: '#666' }}>{error}</p>
        <button 
          onClick={fetchLeaves}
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
    <div className="leave-list-page" style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main, #333)' }}>Demandes de congé</h2>
          <p style={{ color: '#777', fontSize: '13px', margin: '3px 0' }}>Historique et suivi du circuit d'approbation ministériel.</p>
        </div>
        <button 
          onClick={() => navigate('/leaves/new')} 
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#2e7d32', 
            color: '#fff', 
            border: 'none', 
            borderRadius: '6px', 
            cursor: 'pointer', 
            fontWeight: '600'
          }}
        >
          ✍️ Créer une Demande
        </button>
      </div>

      <div style={{ 
        backgroundColor: 'var(--bg-card, #fff)', 
        borderRadius: '8px', 
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)', 
        overflowX: 'auto' 
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f5f5f5', borderBottom: '2px solid #e0e0e0' }}>
              <th style={thStyle}>Agent</th>
              <th style={thStyle}>Type</th>
              <th style={thStyle}>Période</th>
              <th style={thStyle}>Statut</th>
              <th style={{...thStyle, textAlign: 'center'}}>Acte Administratif</th>
            </tr>
          </thead>
          <tbody>
            {leaves.length === 0 ? (
              <tr><td colSpan="5" style={{ textAlign: 'center', padding: '30px', color: '#999', fontStyle: 'italic' }}>Aucun dossier de congé enregistré.</td></tr>
            ) : (
              leaves.map((leave) => (
                <tr key={leave.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={tdStyle}>
                    <strong>{leave.employee?.full_name || 'Employé'}</strong>
                    <br/>
                    <span style={{ fontSize: '12px', color: '#666' }}>IM: {leave.employee?.im || '-'}</span>
                  </td>
                  <td style={tdStyle}>{leave.type || '-'}</td>
                  <td style={tdStyle}>
                    Du {new Date(leave.start_date).toLocaleDateString('fr-FR')}
                    <br/>au {new Date(leave.end_date).toLocaleDateString('fr-FR')}
                  </td>
                  <td style={tdStyle}>{getStatusBadge(leave.status)}</td>
                  <td style={{...tdStyle, textAlign: 'center'}}>
                    {leave.status === 'validated' ? (
                      <button 
                        onClick={() => handleGenerateCertificate(leave.employee_id, leave.id)}
                        disabled={generating === leave.id}
                        style={{ 
                          padding: '6px 14px', 
                          backgroundColor: generating === leave.id ? '#9e9e9e' : '#0288d1', 
                          color: '#fff', 
                          border: 'none', 
                          borderRadius: '4px', 
                          cursor: generating === leave.id ? 'not-allowed' : 'pointer', 
                          fontSize: '12px',
                          fontWeight: '500'
                        }}
                      >
                        {generating === leave.id ? '⏳ Génération...' : '🖨️ Éditer la Décision'}
                      </button>
                    ) : (
                      <span style={{ fontStyle: 'italic', color: '#aaa', fontSize: '12px' }}>
                        En attente de validation finale
                      </span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const thStyle = { padding: '14px 16px', fontWeight: '600', color: '#555', fontSize: '13px' };
const tdStyle = { padding: '14px 16px', color: 'var(--text-main, #333)', verticalAlign: 'middle' };

export default LeaveList;