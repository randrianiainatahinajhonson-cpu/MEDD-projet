// src/templates/certificates/CertificateAdmin.js
const CertificateAdminTemplate = {
    getTitle() {
      return 'CERTIFICAT ADMINISTRATIF';
    },
  
    getContent(employee, options) {
      const dateFormatter = options.dateFormatter;
      return `
        <p>
          Je, soussigné, <strong>Directeur des Ressources Humaines</strong> du
          Ministère de l'Environnement et du Développement Durable, certifie que :
        </p>
  
        <p style="margin-top: 20px;">
          Monsieur <strong>${employee.full_name}</strong>, IM. ${employee.im},
          ${employee.categorie ? `Agent de la catégorie ${employee.categorie}` : 'Agent'},
          en service au sein du Ministère de l'Environnement et du Développement Durable
          depuis le <strong>${dateFormatter.formatFrench(employee.date_entree)}</strong>
          (date de son entrée dans l'Administration). Il exerce actuellement les fonctions de
          <strong>${employee.fonction || 'fonction non spécifiée'}</strong> auprès de la
          ${employee.direction || 'Direction Générale'}.
        </p>
  
        <p style="margin-top: 30px;">
          En foi de quoi, le présent Certificat est établi pour servir et valoir ce que de droit.
        </p>
      `;
    }
  };
  
  module.exports = CertificateAdminTemplate;