// backend/src/templates/certificates/AttestationPriseService.js
const AttestationPriseServiceTemplate = {
    getTitle() {
      return 'ATTESTATION DE PRISE DE SERVICE';
    },
    
    getContent(employee, dateFormatter) {
      return `
        <p>
          Je soussigné, <strong>Directeur des Ressources Humaines</strong> du 
          Ministère de l'Environnement et du Développement Durable, atteste que :
        </p>
        
        <p style="margin-top: 20px;">
          <strong>Monsieur ${employee.nomComplet}</strong>, IM. ${employee.matricule}, 
          ${employee.statut || 'Agent Contractuel EFA'} de la ${employee.categorie}, 
          en service auprès de la <strong>${employee.service}</strong>. 
          Budget : Général, Chapitre : 00-44-0-110, <strong>a pris son service le 
          ${dateFormatter.formatFrench(employee.dateEntree)}</strong> au sein du 
          Ministère de l'Environnement et du Développement Durable.
        </p>
        
        <p style="margin-top: 30px;">
          En foi de quoi, la présente attestation lui est délivrée pour servir et valoir ce que de droit.
        </p>
      `;
    }
  };
  
  module.exports = AttestationPriseServiceTemplate;