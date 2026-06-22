// frontend/src/pages/AdministrativeDocuments/DocumentHistory.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import documentService from '../../services/documentService';
import notificationService from '../../services/notificationService';
import { formatDateFR, formatDocumentType } from '../../utils/formatters';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const DocumentHistory = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('ALL');
  const [deletingId, setDeletingId] = useState(null); // Pour suivre quel document est en cours de suppression

  useEffect(() => {
    const loadHistory = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const data = await documentService.getAllDocuments();
        console.log('📄 Documents chargés:', data);
        
        if (Array.isArray(data)) {
          setDocuments(data);
        } else if (data && Array.isArray(data.data)) {
          setDocuments(data.data);
        } else {
          setDocuments([]);
        }
      } catch (err) {
        console.error("❌ Erreur historique documents :", err);
        setError("Impossible de charger l'historique des pièces administratives.");
        setDocuments([]);
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, []);

  // ✅ Fonction pour supprimer un document
  const handleDelete = async (id, reference) => {
    // Demander confirmation avant de supprimer
    if (!window.confirm(`Êtes-vous sûr de vouloir supprimer le document ${reference || id} ?`)) {
      return;
    }

    try {
      setDeletingId(id);
      await documentService.deleteDocument(id);
      
      // Mettre à jour la liste des documents
      setDocuments(prevDocs => prevDocs.filter(doc => doc.id !== id));
      
      notificationService.success(`Document ${reference || id} supprimé avec succès`);
    } catch (error) {
      console.error('❌ Erreur suppression:', error);
      notificationService.error('Erreur lors de la suppression du document');
    } finally {
      setDeletingId(null);
    }
  };

  // Filtrer les documents
  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = 
      doc.employee?.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.employee?.im?.toString().includes(searchTerm) ||
      doc.reference_number?.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesType = selectedType === 'ALL' || doc.document_type === selectedType;
    
    return matchesSearch && matchesType;
  });

  if (loading) return <LoadingSpinner message="Chargement des archives administratives..." />;

  return (
    <div className="document-history-page" style={{ width: '100%' }}>
      <div style={{ marginBottom: '25px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0' }}>
            Historique des Documents Générés
          </h2>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '13.5px' }}>
            Consultez, filtrez et gérez l'ensemble des actes officiels et certificats émis.
          </p>
          {user && (
            <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#888' }}>
              Connecté en tant que : <strong>{user.email}</strong> ({user.role})
            </p>
          )}
        </div>
        <button 
          onClick={() => navigate('/certificate')} 
          style={{ marginLeft: 'auto', padding: '10px 20px', backgroundColor: '#1a3a5c', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
        >
          ⚙️ Émettre un nouveau document
        </button>
      </div>

      {/* Filtres */}
      <div style={{ backgroundColor: 'var(--bg-card)', padding: '16px 20px', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '20px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <div style={{ flex: '2', minWidth: '250px' }}>
          <input 
            type="text" 
            placeholder="Rechercher par nom, matricule ou référence..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
            style={{ width: '100%', padding: '10px 12px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '14px' }} 
          />
        </div>
        <div style={{ flex: '1', minWidth: '200px' }}>
          <select 
            value={selectedType} 
            onChange={(e) => setSelectedType(e.target.value)} 
            style={{ width: '100%', padding: '10px 12px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '14px', cursor: 'pointer' }}
          >
            <option value="ALL">Tous les types</option>
            <option value="certificat_administratif">Certificats Administratifs</option>
            <option value="attestation_non_interruption">Attestations de Non-Interruption</option>
            <option value="attestation_prise_service">Attestations de Prise de Service</option>
            <option value="decision_conge">Décisions de Congé</option>
            <option value="certificat_conge">Certificats de Congé</option>
          </select>
        </div>
      </div>

      {error && (
        <div style={{ padding: '15px', backgroundColor: 'rgba(211,47,47,0.1)', color: 'var(--danger-color)', borderRadius: '6px', marginBottom: '20px', fontWeight: '500' }}>
          ⚠️ {error}
        </div>
      )}

      {/* Tableau */}
      <div style={{ backgroundColor: 'var(--bg-card)', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        {filteredDocuments.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
            Aucun document ne correspond à vos critères de recherche.
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f3f4f6', borderBottom: '2px solid #e5e7eb' }}>
                <th style={{ padding: '12px 16px', textAlign: 'left' }}>Date</th>
                <th style={{ padding: '12px 16px', textAlign: 'left' }}>Référence</th>
                <th style={{ padding: '12px 16px', textAlign: 'left' }}>Agent</th>
                <th style={{ padding: '12px 16px', textAlign: 'left' }}>Type</th>
                <th style={{ padding: '12px 16px', textAlign: 'left' }}>Statut</th>
                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocuments.map((doc) => (
                <tr key={doc.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '12px 16px', fontWeight: '500' }}>
                    {formatDateFR(doc.createdAt || doc.created_at)}
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <code style={{ fontSize: '12px', padding: '2px 6px', backgroundColor: '#f3f4f6', borderRadius: '4px', color: '#333' }}>
                      {doc.reference_number || `DOC-${doc.id}`}
                    </code>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ fontWeight: '600', color: '#333' }}>
                      {doc.employee?.full_name || 'Non spécifié'}
                    </div>
                    <div style={{ fontSize: '11px', color: '#666' }}>
                      IM: {doc.employee?.im || '-'}
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ fontSize: '12.5px', fontWeight: '500', color: '#1a3a5c' }}>
                      {formatDocumentType(doc.document_type || doc.type)}
                    </span>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: '500',
                      backgroundColor: doc.status === 'generated' ? '#fff3cd' :
                                     doc.status === 'printed' ? '#d4edda' :
                                     doc.status === 'archived' ? '#cfe2ff' :
                                     doc.status === 'cancelled' ? '#f8d7da' : '#e2e3e5',
                      color: doc.status === 'generated' ? '#856404' :
                             doc.status === 'printed' ? '#155724' :
                             doc.status === 'archived' ? '#084298' :
                             doc.status === 'cancelled' ? '#721c24' : '#383d41'
                    }}>
                      {doc.status === 'generated' ? 'Généré' :
                       doc.status === 'printed' ? 'Imprimé' :
                       doc.status === 'archived' ? 'Archivé' :
                       doc.status === 'cancelled' ? 'Annulé' : doc.status}
                    </span>
                  </td>
                  <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                      {/* Bouton Ouvrir */}
                      <button 
                        onClick={() => navigate(`/documents/preview/${doc.id}`)} 
                        style={{ 
                          padding: '6px 12px', 
                          fontSize: '12px', 
                          backgroundColor: 'transparent', 
                          border: '1px solid #1a3a5c', 
                          borderRadius: '4px', 
                          color: '#1a3a5c', 
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = '#1a3a5c';
                          e.target.style.color = 'white';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = 'transparent';
                          e.target.style.color = '#1a3a5c';
                        }}
                      >
                        👁️ Ouvrir
                      </button>

                      {/* ✅ Bouton Supprimer */}
                      <button 
                        onClick={() => handleDelete(doc.id, doc.reference_number)}
                        disabled={deletingId === doc.id}
                        style={{ 
                          padding: '6px 12px', 
                          fontSize: '12px', 
                          backgroundColor: deletingId === doc.id ? '#f5f5f5' : 'transparent',
                          border: '1px solid #dc3545', 
                          borderRadius: '4px', 
                          color: deletingId === doc.id ? '#999' : '#dc3545', 
                          cursor: deletingId === doc.id ? 'not-allowed' : 'pointer',
                          transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => {
                          if (!deletingId) {
                            e.target.style.backgroundColor = '#dc3545';
                            e.target.style.color = 'white';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!deletingId) {
                            e.target.style.backgroundColor = 'transparent';
                            e.target.style.color = '#dc3545';
                          }
                        }}
                      >
                        {deletingId === doc.id ? '⏳ Suppression...' : '🗑️ Supprimer'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pied de page avec le nombre de documents */}
      <div style={{ 
        marginTop: '16px', 
        padding: '12px 16px', 
        fontSize: '13px', 
        color: '#666',
        textAlign: 'right',
        borderTop: '1px solid #e5e7eb'
      }}>
        Total : {filteredDocuments.length} document{filteredDocuments.length > 1 ? 's' : ''}
      </div>
    </div>
  );
};

export default DocumentHistory;