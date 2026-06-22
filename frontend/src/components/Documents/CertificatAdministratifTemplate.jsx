import React from 'react';

const CertificatAdministratifTemplate = ({ data }) => {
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
          CERTIFICAT ADMINISTRATIF
        </h2>
      </div>

      <div className="document-body" style={{ lineHeight: '1.8', fontSize: '15px', textAlign: 'justify' }}>
        <p>
          Je, soussigné, Directeur des Ressources Humaines du Ministère de l'Environnement et du Développement Durable, 
          certifie que les informations administratives concernant l'agent ci-après désigné sont conformes aux registres de la Direction :
        </p>

        <div style={{ marginTop: '25px', paddingLeft: '20px' }}>
          <p>Nom complet : <strong>{employee.full_name || '......................................................'}</strong></p>
          <p>Matricule (IM) : <strong>{employee.im || '........................'}</strong></p>
          <p>Corps de métier : <strong>{employee.corps || '......................................................'}</strong></p>
          <p>Catégorie / Grade : <strong>{employee.category || '...'} / {employee.grade || '.................'}</strong></p>
          <p>Indice actuel : <strong>{employee.indice || '........'}</strong></p>
          <p>Fonction occupée : <strong>{employee.fonction || employee.function || 'Agent'}</strong></p>
          <p>Direction / Service : <strong>{employee.direction || '......................................................'}</strong></p>
          <p>Date d'entrée au Ministère : <strong>{formatDate(employee.date_entree || employee.dateEntree)}</strong></p>
        </div>

        <p style={{ marginTop: '30px' }}>
          Le présent certificat est délivré à l'intéressé(e) pour servir et valoir ce que de droit.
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

export default CertificatAdministratifTemplate;