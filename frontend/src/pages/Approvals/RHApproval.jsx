import React, { useState, useEffect } from 'react';
import approvalService from '../../services/approvalService';
import leaveService from '../../services/leaveService';
import notificationService from '../../services/notificationService';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const RHApproval = () => {
  const [pendingLeaves, setPendingLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rejectComment, setRejectComment] = useState({});

  const loadRequests = async () => {
    try {
      setLoading(true);
      const all = await leaveService.getLeaveRequests();
      // Filtrer pour n'afficher que les demandes au statut 'pending'
      setPendingLeaves(all.filter(l => l.status === 'pending'));
    } catch (err) {
      notificationService.error("Erreur de chargement des dossiers RH.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadRequests(); }, []);

  const handleApprove = async (id) => {
    try {
      await approvalService.approveByRH(id);
      notificationService.success("Demande approuvée avec succès et transmise au Directeur.");
      loadRequests();
    } catch (err) {
      notificationService.error("Action impossible.");
    }
  };

  const handleReject = async (id) => {
    const comment = rejectComment[id];
    if (!comment || comment.trim() === '') {
      notificationService.warn("Un motif de rejet est obligatoire.");
      return;
    }
    try {
      await approvalService.rejectLeaveRequest(id, comment);
      notificationService.info("La demande a été rejetée.");
      loadRequests();
    } catch (err) {
      notificationService.error("Échec de l'action.");
    }
  };

  if (loading) return <LoadingSpinner message="Chargement du registre des validations RH..." />;

  return (
    <div className="approval-page" style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#1b5e20', marginBottom: '5px' }}>Validation RH</h2>
      <p style={{ color: '#666', fontSize: '13px', marginBottom: '20px' }}>Premier niveau de contrôle : Validation et transmission des dossiers de congés.</p>

      {pendingLeaves.length === 0 ? (
        <div style={{ padding: '40px', textAlign: 'center', backgroundColor: '#fff', borderRadius: '8px', color: '#aaa', fontStyle: 'italic' }}>Aucun dossier en attente de visa RH pour le moment.</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {pendingLeaves.map(leave => (
            <div key={leave.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 6px rgba(0,0,0,0.05)', flexWrap: 'wrap', gap: '20px' }}>
              <div>
                <h4 style={{ margin: '0 0 5px 0', fontSize: '16px' }}>{leave.Employee?.full_name} (IM: {leave.Employee?.im})</h4>
                <p style={{ margin: '2px 0', fontSize: '14px', color: '#555' }}>Type : <strong>{leave.type}</strong></p>
                <p style={{ margin: '2px 0', fontSize: '13px', color: '#777' }}>Période : Du {new Date(leave.start_date).toLocaleDateString('fr-FR')} au {new Date(leave.end_date).toLocaleDateString('fr-FR')}</p>
                {leave.reason && <p style={{ margin: '5px 0 0 0', fontSize: '13px', color: '#888', fontStyle: 'italic' }}>Motif : "{leave.reason}"</p>}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  <input type="text" placeholder="Motif si rejet..." value={rejectComment[leave.id] || ''} onChange={(e) => setRejectComment({...rejectComment, [leave.id]: e.target.value})} style={{ padding: '6px 10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '13px' }} />
                  <button onClick={() => handleReject(leave.id)} style={{ padding: '6px 12px', backgroundColor: '#d32f2f', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}>❌ Rejeter</button>
                </div>
                <button onClick={() => handleApprove(leave.id)} style={{ padding: '12px 20px', backgroundColor: '#2e7d32', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>✓ Approuver & Transmettre</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RHApproval;