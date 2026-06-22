// src/templates/certificates/ValidationConge.js
const ValidationCongeTemplate = {
    getTitle() {
      return 'CERTIFICAT DE VALIDATION DE CONGÉ';
    },
  
    getContent(employee, options) {
      const dateFormatter = options.dateFormatter;
      const leave = options.leave || {};
      
      return `
        <p>
          Je, soussigné, <strong>Directeur des Ressources Humaines</strong> du
          Ministère de l'Environnement et du Développement Durable, certifie que :
        </p>
  
        <p style="margin-top: 20px;">
          Monsieur <strong>${employee.full_name}</strong>, IM. ${employee.im},
          ${employee.fonction || 'Agent'} à la ${employee.direction || 'Direction Générale'},
        </p>
  
        <p style="margin-top: 20px;">
          A bénéficié d'un congé de <strong>${leave.days_count || '---'}</strong> jours
          du <strong>${dateFormatter.formatFrench(leave.start_date)}</strong> au
          <strong>${dateFormatter.formatFrench(leave.end_date)}</strong>.
        </p>
  
        <p style="margin-top: 20px;">
          Ce congé a été validé conformément à la réglementation en vigueur.
        </p>
  
        <p style="margin-top: 30px;">
          En foi de quoi, le présent certificat lui est délivré pour servir et valoir ce que de droit.
        </p>
      `;
    }
  };
  
  module.exports = ValidationCongeTemplate;