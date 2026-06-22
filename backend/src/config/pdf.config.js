// src/config/pdf.config.js
const path = require('path');

module.exports = {
  // Configuration Puppeteer
  puppeteer: {
    executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || null,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--disable-web-security',
      '--disable-features=IsolateOrigins,site-per-process'
    ],
    headless: 'new',
    timeout: 30000
  },

  // Configuration PDF par défaut
  pdf: {
    format: 'A4',
    margin: {
      top: '2cm',
      bottom: '2cm',
      left: '2cm',
      right: '2cm'
    },
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: false,
    landscape: false,
    scale: 1,
    pageRanges: '1'
  },

  // Dossiers et fichiers
  paths: {
    certificates: path.join(__dirname, '../uploads/certificates'),
    temp: path.join(__dirname, '../uploads/temp'),
    templates: path.join(__dirname, '../templates')
  },

  // Nettoyage
  cleanup: {
    tempFilesMaxAge: 3600000, // 1 heure
    certificatesMaxAge: 86400000, // 24 heures
    cleanupInterval: 3600000 // 1 heure
  },

  // Formats de documents
  documentFormats: {
    A4: { width: 210, height: 297, unit: 'mm' },
    A5: { width: 148, height: 210, unit: 'mm' },
    LETTER: { width: 216, height: 279, unit: 'mm' }
  },

  // Polices et styles
  fonts: {
    primary: "'Times New Roman', Times, serif",
    secondary: "'Arial', 'Helvetica', sans-serif",
    monospace: "'Courier New', monospace"
  },

  // Logos (chemins)
  logos: {
    madagascar: path.join(__dirname, '../../frontend/src/images/logo-madagascar.png'),
    medd: path.join(__dirname, '../../frontend/src/images/logo-medd.png'),
    ravinala: path.join(__dirname, '../../frontend/src/images/ravinala.jpg')
  },

  // Templates par défaut
  defaultTemplates: {
    certificat_administratif: {
      title: 'CERTIFICAT ADMINISTRATIF',
      signature: 'Gildas RANDRIANASOLOMANA',
      signatureTitle: 'Le Directeur des Ressources Humaines'
    },
    attestation_non_interruption: {
      title: 'ATTESTATION DE NON INTERRUPTION DE SERVICE',
      signature: 'Gildas RANDRIANASOLOMANA',
      signatureTitle: 'Le Directeur des Ressources Humaines'
    },
    attestation_prise_service: {
      title: 'ATTESTATION DE PRISE DE SERVICE',
      signature: 'Gildas RANDRIANASOLOMANA',
      signatureTitle: 'Le Directeur des Ressources Humaines'
    },
    certificat_conge: {
      title: 'CERTIFICAT DE VALIDATION DE CONGÉ',
      signature: 'Gildas RANDRIANASOLOMANA',
      signatureTitle: 'Le Directeur des Ressources Humaines'
    }
  }
};