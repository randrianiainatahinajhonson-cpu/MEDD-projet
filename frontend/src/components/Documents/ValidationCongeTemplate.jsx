import React from 'react';

const ValidationCongeTemplate = ({ data }) => {
  // Extraction sécurisée des données de l'employé et des options de congé
  const employee = data?.employee || {};
  const leave = data?.options?.leave || {};
  
  // Formatage local des dates au standard DD/MM/YYYY
  const formatDate = (dateString) => {
    if (!dateString) return '...................';
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  return (
    <div className="document-template-container">
      {/* Entête Officielle MEDD */}
      <div className="document-header" style={{ textAlign: 'center', marginBottom: '30px' }}>
        <p style={{ fontWeight: 'bold', textTransform: 'uppercase', fontSize: '14px', margin: '2px 0' }}>
          Ministère de l'Environnement et du Développement Durable
        </p>
        <p style={{ fontSize: '12px', margin: '2px 0', fontStyle: 'italic' }}>
          Direction des Ressources Humaines
        </p>
        <p style={{ fontSize: '11px', margin: '2px 0' }}>
          Service de la Formation et de la Gestion des Carrières
        </p>
        <div style={{ width: '80px', height: '2px', backgroundColor: '#000', margin: '15px auto' }}></div>
      </div>

      {/* Titre du Document */}
      <div className="document-title" style={{ textAlign: 'center', margin: '40px 0' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', textDecoration: 'underline', letterSpacing: '1px' }}>
          CERTIFICAT DE VALIDATION DE CONGÉ
        </h2>
        {data?.document_reference && (
          <p style={{ fontSize: '12px', marginTop: '5px' }}>N° : {data.document_reference}/MEDD/DRH/SFGC</p>
        )}
      </div>

      {/* Corps du Document */}
      <div className="document-body" style={{ lineHeight: '1.8', fontSize: '15px', textAlign: 'justify' }}>
        <p>
          Je, soussigné, <strong>Directeur des Ressources Humaines</strong> du Ministère de l'Environnement 
          et du Développement Durable, certifie que :
        </p>

        <div style={{ marginTop: '25px', paddingLeft: '20px' }}>
          <p>Monsieur / Madame : <strong>{employee.full_name || '......................................................'}</strong></p>
          <p>Numéro de Matricule (IM) : <strong>{employee.im || '........................'}</strong></p>
          <p>Corps : <strong>{employee.corps || '......................................................'}</strong></p>
          <p>Grade : <strong>{employee.grade || '......................................................'}</strong></p>
          <p>Fonction : <strong>{employee.fonction || employee.function || 'Agent'}</strong></p>
          <p>Direction d'Attachement : <strong>{employee.direction || '......................................................'}</strong></p>
        </div>

        <p style={{ marginTop: '25px' }}>
          Est autorisé(e) à bénéficier d'un congé de type <strong>{leave.type || 'Annuel'}</strong> 
          pour une durée de <strong>{leave.duration_days || '......'} jours</strong>.
        </p>

        <p>
          Ce congé prendra effet du <strong>{formatDate(leave.start_date)}</strong> au <strong>{formatDate(leave.end_date)}</strong> inclus.
        </p>

        <p style={{ marginTop: '30px' }}>
          En foi de quoi, le présent certificat est établi pour servir et valoir ce que de droit.
        </p>
      </div>

      {/* Zone de Signature Basse Droite */}
      <div className="document-footer" style={{ marginTop: '60px', float: 'right', textAlign: 'center', width: '250px' }}>
        <p style={{ fontSize: '14px', margin: '0' }}>
          Fait à Nanisana, le {formatDate(new Date())}
        </p>
        <p style={{ fontWeight: 'bold', marginTop: '10px', textDecoration: 'underline' }}>
          Le Directeur des Ressources Humaines
        </p>
        <div style={{ height: '80px' }}></div> {/* Espace réservé pour la signature et le sceau */}
      </div>
      
      <div style={{ clear: 'both' }}></div>
    </div>
  );
};

export default ValidationCongeTemplate;