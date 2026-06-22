// src/templates/index.js
const DocumentTemplate = require('./base/DocumentTemplate');
const CertificateAdminTemplate = require('./certificates/CertificateAdmin');
const AttestationPriseServiceTemplate = require('./certificates/AttestationPriseService');
const AttestationNonInterruptionTemplate = require('./certificates/AttestationNonInterruption');
const ValidationCongeTemplate = require('./certificates/ValidationConge');
const DateFormatter = require('../utils/formatDate');

const DOCUMENT_TYPES = {
  'administrative': CertificateAdminTemplate,
  'prise_service': AttestationPriseServiceTemplate,
  'non_interruption': AttestationNonInterruptionTemplate,
  'conge_validation': ValidationCongeTemplate
};

class TemplateManager {
  constructor() {
    this.baseTemplate = new DocumentTemplate();
    this.dateFormatter = DateFormatter;
  }

  generateHTML(type, employee, options = {}) {
    const template = DOCUMENT_TYPES[type];
    if (!template) {
      throw new Error(`Template non trouvé pour le type: ${type}`);
    }

    const title = template.getTitle();
    const content = template.getContent(employee, {
      dateFormatter: this.dateFormatter,
      ...options
    });

    return this.baseTemplate.renderFullDocument({
      title,
      content,
      referenceNumber: options.certificateNumber || `MEDD/${new Date().getFullYear()}`,
      date: options.issue_date || new Date().toISOString().split('T')[0],
      signatureName: 'Gildas RANDRIANASOLOMANA'
    });
  }
}

module.exports = new TemplateManager();