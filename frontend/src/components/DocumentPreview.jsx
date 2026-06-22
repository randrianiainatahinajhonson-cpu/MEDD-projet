import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import documentService from '../services/documentService';
import notificationService from '../services/notificationService';
import LoadingSpinner from './common/LoadingSpinner';

// Importation des gabarits de rendu
import CertificatAdministratifTemplate from './documents/CertificatAdministratifTemplate';
import AttestationNonInterruptionTemplate from './documents/AttestationNonInterruptionTemplate';
import AttestationPriseServiceTemplate from './documents/AttestationPriseServiceTemplate';
import ValidationCongeTemplate from './documents/ValidationCongeTemplate';

const DocumentPreview = () => {
  const { id } = useParams(); // ID du document généré transmis par l'URL
  const navigate = useNavigate();
  const [documentData, setDocumentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const fetchDocument = async () => {
      try {
        setLoading(true);
        const data = await documentService.getDocumentById(id);
        setDocumentData(data);
      } catch (error) {
        console.error("Erreur de chargement du document :", error);
        notificationService.error("Impossible de charger la prévisualisation du document.");
        navigate('/documents/history');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchDocument();
    }
  }, [id, navigate]);

  // Déclenchement de l'impression native du navigateur
  const handlePrint = () => {
    window.print();
    notificationService.success("Impression lancée.");
  };

  // Téléchargement du fichier PDF via le flux binaire blob du backend
  const handleDownloadPDF = async () => {
    try {
      setDownloading(true);
      const blobData = await documentService.downloadPDF(id);
      
      // Création d'un lien éphémère de téléchargement dans le DOM
      const url = window.URL.createObjectURL(new Blob([blobData], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `MEDD_Document_${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      
      // Nettoyage
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      notificationService.success("Téléchargement du PDF terminé.");
    } catch (error) {
      console.error("Erreur lors du téléchargement :", error);
      notificationService.error("Erreur lors de la génération et du téléchargement du PDF.");
    } finally {
      setDownloading(false);
    }
  };

  if (loading) return <LoadingSpinner message="Génération de la prévisualisation..." />;
  if (!documentData) return <div className="error-view">Aucun document trouvé.</div>;

  // Sélection dynamique du gabarit selon le type enregistré en BDD
  const renderTemplate = () => {
    switch (documentData.type) {
      case 'CERTIFICAT_ADMINISTRATIF':
        return <CertificatAdministratifTemplate data={documentData} />;
      case 'ATTESTATION_NON_INTERRUPTION':
        return <AttestationNonInterruptionTemplate data={documentData} />;
      case 'ATTESTATION_PRISE_SERVICE':
        return <AttestationPriseServiceTemplate data={documentData} />;
      case 'VALIDATION_CONGE':
        return <ValidationCongeTemplate data={documentData} />;
      default:
        return <div className="alert alert-warning">Type de document inconnu ou non supporté.</div>;
    }
  };

  return (
    <div className="preview-page-container">
      {/* Barre d'actions supérieure cachée lors de l'impression via CSS @media print */}
      <div className="preview-actions-bar no-print" style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '15px',
        backgroundColor: 'var(--bg-card)',
        borderRadius: '8px',
        marginBottom: '20px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <button 
          onClick={() => navigate(-1)} 
          className="btn btn-secondary"
          style={{ padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}
        >
          ← Retour à l'édition
        </button>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={handlePrint} 
            className="btn btn-primary"
            style={{ padding: '8px 16px', borderRadius: '4px', backgroundColor: '#2e7d32', color: '#fff', border: 'none', cursor: 'pointer' }}
          >
            🖨️ Imprimer
          </button>
          
          <button 
            onClick={handleDownloadPDF} 
            disabled={downloading}
            className="btn btn-success"
            style={{ padding: '8px 16px', borderRadius: '4px', backgroundColor: '#0288d1', color: '#fff', border: 'none', cursor: 'pointer' }}
          >
            {downloading ? 'Téléchargement...' : '📄 Télécharger le PDF'}
          </button>
        </div>
      </div>

      {/* Zone du document réel qui sera imprimée */}
      <div className="printable-paper-sheet" style={{
        backgroundColor: '#fff',
        color: '#000',
        padding: '50px 60px',
        borderRadius: '4px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        minHeight: '297mm', // Format A4 proportionnel
        width: '210mm',
        margin: '0 auto'
      }}>
        {renderTemplate()}
      </div>
    </div>
  );
};

export default DocumentPreview;