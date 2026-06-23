// frontend/src/components/DocumentPreview.jsx
import React, { useRef } from 'react';
import CertificatAdministratifTemplate from './documents/CertificatAdministratifTemplate';
import AttestationNonInterruptionTemplate from './documents/AttestationNonInterruptionTemplate';
import AttestationPriseServiceTemplate from './documents/AttestationPriseServiceTemplate';
import ValidationCongeTemplate from './documents/ValidationCongeTemplate';

const DocumentPreview = ({ document, employee, documentType }) => {
  const printRef = useRef();

  // ✅ Vérifier que les données sont présentes
  console.log('📄 DocumentPreview - document:', document);
  console.log('📄 DocumentPreview - employee:', employee);
  console.log('📄 DocumentPreview - documentType:', documentType);

  // ✅ Si pas de document, afficher un message
  if (!document) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '60px', 
        color: '#666',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px'
      }}>
        <div style={{ fontSize: '40px', marginBottom: '16px' }}>⏳</div>
        <h3>Chargement du document...</h3>
        <p style={{ fontSize: '14px', color: '#999' }}>
          Veuillez patienter pendant la génération du document.
        </p>
      </div>
    );
  }

  // ✅ Si pas d'employé, afficher un message
  if (!employee) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '60px', 
        color: '#666',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px'
      }}>
        <div style={{ fontSize: '40px', marginBottom: '16px' }}>👤</div>
        <h3>Aucun employé sélectionné</h3>
        <p style={{ fontSize: '14px', color: '#999' }}>
          Veuillez sélectionner un employé pour générer un document.
        </p>
      </div>
    );
  }

  // ✅ Préparer les données pour les templates
  const templateData = {
    employee: employee,
    document_reference: document.reference_number || document.certificate_number || 'DOC-2026-001',
    issue_date: document.issue_date || new Date().toISOString().split('T')[0],
    options: document.options || {}
  };

  // ✅ Rendu du template en fonction du type
  const renderTemplate = () => {
    switch (documentType) {
      case 'CERTIFICAT_ADMINISTRATIF':
        return <CertificatAdministratifTemplate data={templateData} />;
      case 'ATTESTATION_NON_INTERRUPTION':
        return <AttestationNonInterruptionTemplate data={templateData} />;
      case 'ATTESTATION_PRISE_SERVICE':
        return <AttestationPriseServiceTemplate data={templateData} />;
      case 'CERTIFICAT_CONGE':
        return <ValidationCongeTemplate data={templateData} />;
      default:
        return <CertificatAdministratifTemplate data={templateData} />;
    }
  };

  return (
    <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 12px rgba(0,0,0,0.1)' }}>
      
      {/* Barre d'actions */}
      <div style={{
        padding: '16px 24px',
        borderBottom: '1px solid #e5e7eb',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '8px'
      }}>
        <div>
          <span style={{ fontWeight: '600', fontSize: '14px' }}>
            📄 {document.reference_number || document.certificate_number || 'Document'}
          </span>
          <span style={{ marginLeft: '12px', fontSize: '12px', color: '#666' }}>
            {employee.full_name} - IM: {employee.im}
          </span>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => window.print()}
            style={{
              padding: '8px 16px',
              backgroundColor: '#1a3a5c',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            🖨️ Imprimer
          </button>
        </div>
      </div>

      {/* Contenu du document */}
      <div ref={printRef} style={{ padding: '40px', backgroundColor: 'white', minHeight: '500px' }}>
        {renderTemplate()}
      </div>

    </div>
  );
};

export default DocumentPreview;