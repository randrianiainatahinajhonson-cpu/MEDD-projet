// src/utils/constants.js
module.exports = {
  DOCUMENT_TYPES: {
    CERTIFICAT_ADMIN: 'administrative',
    PRISE_SERVICE: 'prise_service',
    NON_INTERRUPTION: 'non_interruption',
    CONGE_VALIDATION: 'conge_validation'
  },

  LEAVE_STATUS: {
    PENDING: 'pending',
    APPROVED_BY_RH: 'approved_by_rh',
    VALIDATED: 'validated',
    REJECTED: 'rejected',
    CANCELLED: 'cancelled'
  },

  USER_ROLES: {
    ADMIN: 'admin',
    RH: 'rh',
    DIRECTEUR: 'directeur',
    USER: 'user'
  },

  PDF_CONFIG: {
    format: 'A4',
    margin: { top: '2cm', bottom: '2cm', left: '2cm', right: '2cm' },
    printBackground: true
  }
};