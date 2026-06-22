import React from 'react';

const AttestationNonInterruptionTemplate = ({ data }) => {
  const employee = data?.employee || {};
  
  const formatDate = (dateString) => {
    if (!dateString) return '...................';
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  return (
    <div className="document-template-container">
      <div className="document-header" style={{ textAlign: 'center', marginBottom: '30px' }}>
        <p style={{ fontWeight: 'bold', textTransform: 'uppercase', fontSize: '14px', margin: '2px 0' }}>
          Ministère de l'Environnement et du Développement Durable
        </p>
        <p style={{ fontSize: '12px', margin: '2px 0', fontStyle: 'italic' }}>Direction des Ressources Humaines</p>
        <div style={{ width: '80px', height: '2px', backgroundColor: '#000', margin: '15px auto' }}></div>
      </div>

      <div className="document-title" style={{ textAlign: 'center', margin: '40px 0' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', textDecoration: 'underline' }}>
          ATTESTATION DE NON-INTERRUPTION DE SERVICE
        </h2>
      </div>

      <div className="document-body" style={{ lineHeight: '1.8', fontSize: '15px', textAlign: 'justify' }}>
        <p>
          Je, soussigné, Directeur des Ressources Humaines, atteste que Monsieur / Madame 
          <strong> {employee.full_name || '......................................................'}</strong>, 
          IM. <strong>{employee.im || '.................'}</strong>, titulaire du corps des <strong>{employee.corps || '.........................'}</strong>, 
          exerçant ses fonctions en qualité de <strong>{employee.fonction || employee.function || 'Agent'}</strong> au sein de la 
          <strong> {employee.direction || '......................................................'}</strong>, a accompli son service de manière 
          continue et sans interruption depuis sa date de prise de service en date du <strong>{formatDate(employee.date_entree || employee.dateEntree)}</strong> jusqu'à ce jour.
        </p>

        <p style={{ marginTop: '30px' }}>
          En foi de quoi, la présente attestation lui est délivrée pour servir à ce que de droit.
        </p>
      </div>

      <div className="document-footer" style={{ marginTop: '60px', float: 'right', textAlign: 'center', width: '250px' }}>
        <p style={{ fontSize: '14px' }}>Fait à Nanisana, le {formatDate(new Date())}</p>
        <p style={{ fontWeight: 'bold', marginTop: '10px', textDecoration: 'underline' }}>Le Directeur des Ressources Humaines</p>
      </div>
      <div style={{ clear: 'both' }}></div>
    </div>
  );
};

export default AttestationNonInterruptionTemplate;