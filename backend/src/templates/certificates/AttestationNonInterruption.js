// backend/src/templates/certificates/AttestationNonInterruption.js
const AttestationNonInterruptionTemplate = {
    getTitle() {
      return 'ATTESTATION DE NON INTERRUPTION DE SERVICE';
    },
    
    getContent(employee, dateFormatter) {
      return `
        <p>
          Je, soussigné, <strong>Directeur des Ressources Humaines</strong> du 
          Ministère de l'Environnement et du Développement Durable, atteste que :
        </p>
        
        <p style="margin-top: 20px;">
          Monsieur <strong>${employee.nomComplet}</strong>, IM. ${employee.matricule}, 
          ${employee.statut || 'Agent Contractuel EFA'} de la ${employee.categorie}, 
          en service au sein du Ministère de l'Environnement et du Développement Durable 
          <strong>sans interruption</strong> depuis le 
          <strong>${dateFormatter.formatFrench(employee.dateEntree)}</strong> 
          (date de son entrée dans l'Administration). Il est actuellement 
          <strong>${employee.fonction}</strong> auprès de la ${employee.service}.
        </p>
        
        <p style="margin-top: 30px;">
          En foi de quoi, la présente attestation lui est délivrée pour servir et valoir ce que de droit.
        </p>
      `;
    }
  };
  
  module.exports = AttestationNonInterruptionTemplate;