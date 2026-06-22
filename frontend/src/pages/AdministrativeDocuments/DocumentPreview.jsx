// frontend/src/pages/AdministrativeDocuments/DocumentPreview.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import documentService from '../../services/documentService';
import { formatDateFR, formatDocumentType } from '../../utils/formatters';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const DocumentPreview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [documentData, setDocumentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDocumentDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        
        if (!id || id === 'undefined') {
          setError('ID de document invalide');
          setLoading(false);
          return;
        }
        
        console.log('📄 Chargement du document:', id);
        const response = await documentService.getDocumentById(id);
        console.log('📥 Réponse brute:', response);
        
        // ✅ Extraire correctement les données
        let data = response.data || response;
        
        if (!data || typeof data !== 'object') {
          setError('Document non trouvé');
          setLoading(false);
          return;
        }
        
        // ✅ Normaliser les noms de champs (document_type -> type)
        const normalizedData = {
          ...data,
          type: data.document_type || data.type || 'DOCUMENT',
          employee: data.employee || data.Employee || null,
          createdAt: data.createdAt || data.created_at || data.issue_date || new Date().toISOString()
        };
        
        console.log('📄 Données normalisées:', normalizedData);
        setDocumentData(normalizedData);
        
      } catch (err) {
        console.error("❌ Erreur de récupération du document :", err);
        setError("Impossible de charger l'aperçu du document officiel.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchDocumentDetails();
  }, [id]);

  const handlePrint = () => window.print();
  const handleBack = () => navigate('/certificates/history');

  const getGenderTitle = (gender) => {
    if (gender === 'M') return 'Monsieur';
    if (gender === 'F') return 'Madame';
    if (gender === 'Autre') return 'l\'agent';
    return 'l\'agent';
  };

  const getGenderLabel = (gender) => {
    if (gender === 'M') return 'Masculin';
    if (gender === 'F') return 'Féminin';
    if (gender === 'Autre') return 'Autre';
    return 'Non spécifié';
  };

  if (loading) return <LoadingSpinner message="Génération de la mise en page officielle..." />;
  
  if (error || !documentData) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
        <h3>Impossible de charger l'aperçu</h3>
        <p style={{ color: '#666' }}>{error || "Document introuvable."}</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '16px' }}>
          <button 
            onClick={handleBack}
            style={{ 
              padding: '10px 20px',
              backgroundColor: '#1a3a5c',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            Retour à l'historique
          </button>
          <button 
            onClick={() => window.location.reload()}
            style={{ 
              padding: '10px 20px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            🔄 Réessayer
          </button>
        </div>
      </div>
    );
  }

  const { employee, type, reference_number, createdAt } = documentData;

  const employeeGender = employee?.gender || null;
  const genderTitle = getGenderTitle(employeeGender);
  const genderLabel = getGenderLabel(employeeGender);

  return (
    <div className="preview-container" style={containerStyle}>
      <div className="no-print" style={actionBarStyle}>
        <button onClick={handleBack} style={{ padding: '8px 16px', backgroundColor: '#f3f4f6', border: '1px solid #d1d5db', borderRadius: '6px', cursor: 'pointer' }}>
          ⬅️ Retour à l'historique
        </button>
        <button onClick={handlePrint} style={{ padding: '8px 16px', backgroundColor: '#1b5e20', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
          🖨️ Imprimer la pièce officielle
        </button>
      </div>

      <style>{`
        @media print {
          body { background: #fff !important; color: #000 !important; font-family: "Times New Roman", Times, serif !important; }
          .no-print { display: none !important; }
          .main-app-layout { padding-left: 0 !important; }
          .navbar-main, .sidebar-wrapper { display: none !important; }
          .preview-page-a4 { box-shadow: none !important; margin: 0 !important; padding: 0 !important; border: none !important; width: 100% !important; }
        }
      `}</style>

      <div className="preview-page-a4" style={a4SheetStyle}>
        <div style={{ display: 'table', width: '100%', marginBottom: '40px' }}>
          <div style={{ display: 'table-cell', width: '55%', textAlign: 'center', verticalAlign: 'top', fontSize: '12px', lineHeight: '1.4' }}>
            <strong>REPUBLIQUE DE MADAGASCAR</strong><br />
            <span style={{ fontSize: '11px' }}>Fitiavana — Tanindrazana — Fandrosoana</span>
            <div style={{ margin: '10px auto', width: '50px', borderBottom: '1px solid #000' }}></div>
            <strong>MINISTÈRE DE L'ENVIRONNEMENT<br />ET DU DÉVELOPPEMENT DURABLE</strong><br />
            <span style={{ fontSize: '11px' }}>SECRÉTARIAT GÉNÉRAL</span><br />
            <span style={{ fontSize: '11px', textDecoration: 'underline' }}>DIRECTION DES RESSOURCES HUMAINES</span>
            <div style={{ marginTop: '15px', fontSize: '11px', textAlign: 'left', paddingLeft: '20px' }}>
              N° {reference_number || '_________/2026/MEDD/SG/DRH'}
            </div>
          </div>
          <div style={{ display: 'table-cell', width: '45%', textAlign: 'center', verticalAlign: 'top', fontSize: '12px' }}>
            <div style={{ fontWeight: '700', letterSpacing: '1px', marginBottom: '5px' }}>REPOBLIKAN'I MADAGASIKARA</div>
            <span style={{ fontSize: '11px', fontStyle: 'italic' }}>"Fitiavana - Tanindrazana - Fandrosoana"</span>
            <div style={{ marginTop: '40px', fontSize: '12px', textAlign: 'right', paddingRight: '20px' }}>
              Antananarivo, le {formatDateFR(createdAt || new Date())}
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', margin: '40px 0 30px 0' }}>
          <h1 style={{ fontSize: '20px', fontWeight: '800', textDecoration: 'underline', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
            {formatDocumentType(type || 'DOCUMENT')}
          </h1>
        </div>

        <div style={{ fontSize: '14px', lineHeight: '2', textAlign: 'justify', margin: '20px 10px' }}>
          <p style={{ marginBottom: '15px' }}>
            Le Directeur des Ressources Humaines du Ministère de l'Environnement et du Développement Durable certifie que {genderTitle} <strong>{employee?.full_name?.toUpperCase()}</strong> désigné ci-après :
          </p>
          
          <div style={{ paddingLeft: '25px', margin: '20px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <tbody>
                <tr>
                  <td style={tableLabelStyle}>Nom complet :</td>
                  <td style={tableValueStyle}><strong>{employee?.full_name?.toUpperCase()}</strong></td>
                </tr>
                <tr>
                  <td style={tableLabelStyle}>Numéro Matricule (IM) :</td>
                  <td style={tableValueStyle}><strong>{employee?.im}</strong></td>
                </tr>
                <tr>
                  <td style={tableLabelStyle}>Genre :</td>
                  <td style={tableValueStyle}>{genderLabel}</td>
                </tr>
                <tr>
                  <td style={tableLabelStyle}>Corps / Grade :</td>
                  <td style={tableValueStyle}>{employee?.corps || '—'} / {employee?.grade || '—'}</td>
                </tr>
                <tr>
                  <td style={tableLabelStyle}>Fonction :</td>
                  <td style={tableValueStyle}>{employee?.fonction || 'Agent'}</td>
                </tr>
                <tr>
                  <td style={tableLabelStyle}>Direction d'affectation :</td>
                  <td style={tableValueStyle}>{employee?.direction || 'MEDD Nanisana'}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p style={{ marginTop: '25px' }}>
            En foi de quoi, le présent certificat est délivré pour servir et valoir ce que de droit.
          </p>
        </div>

        <div style={{ marginTop: '60px', float: 'right', width: '250px', textAlign: 'center', fontSize: '13px' }}>
          <p style={{ margin: 0 }}>Le Directeur des Ressources Humaines,</p>
          <div style={{ height: '70px' }}></div>
          <p style={{ fontWeight: '700', textDecoration: 'underline' }}>Drs. Director Name</p>
        </div>
        <div style={{ clear: 'both' }}></div>
      </div>
    </div>
  );
};

const containerStyle = { 
  padding: '20px', 
  display: 'flex', 
  flexDirection: 'column', 
  alignItems: 'center', 
  backgroundColor: '#f4f6f9' 
};

const actionBarStyle = { 
  width: '100%', 
  maxWidth: '800px', 
  display: 'flex', 
  justifyContent: 'space-between', 
  marginBottom: '20px', 
  backgroundColor: '#ffffff', 
  padding: '12px 20px', 
  borderRadius: '6px', 
  border: '1px solid #e5e7eb' 
};

const a4SheetStyle = { 
  width: '210mm', 
  minHeight: '297mm', 
  padding: '25mm 20mm', 
  backgroundColor: '#ffffff', 
  boxShadow: '0 4px 15px rgba(0,0,0,0.1)', 
  color: '#000000', 
  fontFamily: 'serif', 
  boxSizing: 'border-box', 
  position: 'relative' 
};

const tableLabelStyle = { 
  padding: '6px 0', 
  width: '35%', 
  color: '#333', 
  border: 'none', 
  fontSize: '14px' 
};

const tableValueStyle = { 
  padding: '6px 0', 
  width: '65%', 
  color: '#000', 
  border: 'none', 
  fontSize: '14px' 
};

export default DocumentPreview;