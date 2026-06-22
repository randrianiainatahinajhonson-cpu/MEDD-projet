/**
 * Formate une date en chaîne lisible au standard administratif français
 * @param {string|Date} dateString 
 * @returns {string} Ex: "15 juin 2026"
 */
export const formatDateFR = (dateString) => {
    if (!dateString) return '—';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };
  
  /**
   * Capitalise la première lettre de chaque mot (Utile pour les noms propres d'agents)
   * @param {string} str 
   * @returns {string}
   */
  export const capitalizeWords = (str) => {
    if (!str) return '';
    return str
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };
  
  /**
   * Renvoie le libellé complet et lisible d'un code de document du MEDD
   * @param {string} typeCode 
   * @returns {string}
   */
  export const formatDocumentType = (typeCode) => {
    const mapping = {
      'CERTIFICAT_ADMINISTRATIF': 'Certificat Administratif',
      'ATTESTATION_NON_INTERRUPTION': 'Attestation de Non-Interruption de Service',
      'ATTESTATION_PRISE_SERVICE': 'Attestation de Prise de Service',
      'VALIDATION_CONGE': 'Certificat de Validation de Congé'
    };
    return mapping[typeCode] || typeCode;
  };