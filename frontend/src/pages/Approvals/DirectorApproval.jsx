import React, { useState, useEffect } from 'react';
import approvalService from '../../services/approvalService';
import leaveService from '../../services/leaveService';
import notificationService from '../../services/notificationService';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const DirectorApproval = () => {
  const [rhApprovedLeaves, setRhApprovedLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rejectComment, setRejectComment] = useState({});

  const loadRequests = async () => {
    try {
      setLoading(true);
      const all = await leaveService.getLeaveRequests();
      // Filtrer pour n'afficher que les demandes approuvées par les RH ('approved_rh')
      setRhApprovedLeaves(all.filter(l => l.status === 'approved_rh'));
    } catch (err) {
      notificationService.error("Erreur de chargement des dossiers Direction.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadRequests(); }, []);

  const handleFinalValidate = async (id) => {
    try {
      await approvalService.validateByDirector(id);
      notificationService.success("Dossier validé et signé définitivement. Le certificat de congé est prêt.");
      loadRequests();
    } catch (err) {
      notificationService.error("Erreur lors du traitement.");
    }
  };

  const handleReject = async (id) => {
    const comment = rejectComment[id];
    if (!comment || comment.trim() === '') {
      notificationService.warn("Un motif de renvoi/rejet est obligatoire.");
      return;
    }
    try {
      await approvalService.rejectLeaveRequest(id, comment);
      notificationService.info("Dossier renvoyé/rejeté.");
      loadRequests();
    } catch (err) {
      notificationService.error("Action impossible.");
    }
  };

  if (loading) return <LoadingSpinner message="Chargement de la pochette des signatures Direction..." />;

  return (
    <div className="approval-page" style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#0288d1', marginBottom: '5px' }}>Validation Directeur</h2>
      <p style={{ color: '#666', fontSize: '13px', marginBottom: '20px' }}>Haute hiérarchie : Signature finale des décisions d'autorisation de congés.</p>

      {rhApprovedLeaves.length === 0 ? (
        <div style={{ padding: '40px', textAlign: 'center', backgroundColor: '#fff', borderRadius: '8px', color: '#aaa', fontStyle: 'italic' }}>Aucun dossier en attente de signature directoriale.</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {rhApprovedLeaves.map(leave => (
            <div key={leave.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 6px rgba(0,0,0,0.05)', flexWrap: 'wrap', gap: '20px' }}>
              <div>
                <h4 style={{ margin: '0 0 5px 0', fontSize: '16px' }}>{leave.Employee?.full_name} (IM: {leave.Employee?.im})</h4>
                <p style={{ margin: '2px 0', fontSize: '14px', color: '#555' }}>Type de Demande : <strong>{leave.type}</strong></p>
                <p style={{ margin: '2px 0', fontSize: '13px', color: '#777' }}>Dates : Du {new Date(leave.start_date).toLocaleDateString('fr-FR')} au {new Date(leave.end_date).toLocaleDateString('fr-FR')}</p>
                <span style={{ fontSize: '11px', backgroundColor: '#e1f5fe', color: '#0288d1', padding: '2px 8px', borderRadius: '10px', fontWeight: 'bold', display: 'inline-block', marginTop: '5px' }}>✓ Approuvé préalablement par la DRH</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  <input type="text" placeholder="Raison du refus..." value={rejectComment[leave.id] || ''} onChange={(e) => setRejectComment({...rejectComment, [leave.id]: e.target.value})} style={{ padding: '6px 10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '13px' }} />
                  <button onClick={() => handleReject(leave.id)} style={{ padding: '6px 12px', backgroundColor: '#d32f2f', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}>Refuser / Renvoyer</button>
                </div>
                <button onClick={() => handleFinalValidate(leave.id)} style={{ padding: '12px 24px', backgroundColor: '#0288d1', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}>✒️ Signer la Décision</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DirectorApproval;