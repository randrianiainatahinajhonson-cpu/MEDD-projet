// src/models/Document.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

/**
 * Modèle pour les documents générés (certificats, décisions, attestations)
 * Permet un suivi unifié de tous les documents administratifs
 */
const Document = sequelize.define('Document', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  
  // Références
  employee_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'employees',
      key: 'id'
    }
  },
  
  generated_by: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  
  // Type de document
  document_type: {
    type: DataTypes.ENUM(
      'certificat_administratif',
      'attestation_non_interruption',
      'attestation_prise_service',
      'certificat_conge',
      'decision_conge',
      'fiche_jouissance'
    ),
    allowNull: false
  },
  
  // Numérotation officielle
  reference_number: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
    comment: 'Numéro officiel unique du document'
  },
  
  official_number: {
    type: DataTypes.STRING(100),
    allowNull: true,
    comment: 'Numéro formaté pour impression (ex: 285-26/MEDD/SG/DRH)'
  },
  
  // Dates
  issue_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    comment: "Date d'émission du document"
  },
  
  effective_date: {
    type: DataTypes.DATEONLY,
    allowNull: true,
    comment: "Date d'effet (pour certificat de congé)"
  },
  
  // Contenu
  title: {
    type: DataTypes.STRING(200),
    allowNull: true,
    comment: 'Titre du document'
  },
  
  content_html: {
    type: DataTypes.TEXT,
    allowNull: false,
    comment: 'Contenu HTML généré pour le PDF'
  },
  
  content_text: {
    type: DataTypes.TEXT,
    allowNull: true,
    comment: 'Contenu texte brut (pour recherche)'
  },
  
  // Fichier
  pdf_path: {
    type: DataTypes.STRING(255),
    allowNull: true,
    comment: 'Chemin vers le fichier PDF généré'
  },
  
  pdf_size: {
    type: DataTypes.INTEGER,
    allowNull: true,
    comment: 'Taille du PDF en bytes'
  },
  
  // Métadonnées
  signature_name: {
    type: DataTypes.STRING(100),
    allowNull: true,
    defaultValue: 'Gildas RANDRIANASOLOMANA',
    comment: 'Nom du signataire'
  },
  
  signature_date: {
    type: DataTypes.DATE,
    allowNull: true,
    comment: 'Date de signature électronique'
  },
  
  is_signed: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    comment: 'Document signé électroniquement'
  },
  
  // Statut
  status: {
    type: DataTypes.ENUM('draft', 'generated', 'printed', 'archived', 'cancelled'),
    defaultValue: 'generated'
  },
  
  // Compteurs
  print_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    comment: "Nombre d'impressions"
  },
  
  download_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    comment: 'Nombre de téléchargements'
  },
  
  // JSON pour données additionnelles
  metadata: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: {},
    comment: 'Données supplémentaires (employé snapshot, etc.)'
  },
  
  // Variables utilisées dans le template
  variables_used: {
    type: DataTypes.JSON,
    allowNull: true,
    comment: 'Variables substituées dans le template'
  },
  
  // Version du template utilisé
  template_version: {
    type: DataTypes.STRING(10),
    defaultValue: '1.0',
    comment: 'Version du template utilisé'
  }
}, {
  tableName: 'documents',
  timestamps: true,
  underscored: true,
  paranoid: true, // Soft delete
  indexes: [
    { fields: ['employee_id'] },
    { fields: ['document_type'] },
    { fields: ['reference_number'], unique: true },
    { fields: ['status'] },
    { fields: ['issue_date'] },
    { fields: ['created_at'] },
    // Index composite pour recherche avancée
    { fields: ['document_type', 'status', 'created_at'] },
    { fields: ['employee_id', 'document_type'] }
  ]
});

// ============================================
// MÉTHODES D'INSTANCE
// ============================================

/**
 * Incrémente le compteur d'impressions
 */
Document.prototype.incrementPrintCount = async function() {
  this.print_count += 1;
  this.status = 'printed';
  await this.save();
  return this.print_count;
};

/**
 * Incrémente le compteur de téléchargements
 */
Document.prototype.incrementDownloadCount = async function() {
  this.download_count += 1;
  await this.save();
  return this.download_count;
};

/**
 * Annule le document
 */
Document.prototype.cancel = async function(reason) {
  this.status = 'cancelled';
  this.metadata = {
    ...this.metadata,
    cancelled_at: new Date().toISOString(),
    cancellation_reason: reason
  };
  await this.save();
};

/**
 * Archive le document
 */
Document.prototype.archive = async function() {
  this.status = 'archived';
  await this.save();
};

/**
 * Signe le document
 */
Document.prototype.sign = async function(signatureName) {
  this.is_signed = true;
  this.signature_name = signatureName || this.signature_name;
  this.signature_date = new Date();
  await this.save();
};

// ============================================
// MÉTHODES STATIQUES
// ============================================

/**
 * Recherche un document par son numéro de référence
 */
Document.findByReference = async function(referenceNumber) {
  return await this.findOne({ 
    where: { reference_number: referenceNumber },
    include: ['employee', 'generator']
  });
};

/**
 * Récupère tous les documents d'un employé
 */
Document.findByEmployee = async function(employeeId, type = null) {
  const where = { employee_id: employeeId };
  if (type) where.document_type = type;
  return await this.findAll({
    where,
    order: [['created_at', 'DESC']],
    include: ['employee']
  });
};

/**
 * Récupère les documents par type
 */
Document.findByType = async function(documentType, status = null) {
  const where = { document_type: documentType };
  if (status) where.status = status;
  return await this.findAll({
    where,
    order: [['created_at', 'DESC']],
    include: ['employee']
  });
};

/**
 * Récupère les statistiques des documents
 */
Document.getStatistics = async function(startDate, endDate) {
 
  const byType = await this.findAll({
    where: {
      created_at: { [Op.between]: [startDate, endDate] }
    },
    attributes: [
      'document_type',
      [sequelize.fn('COUNT', sequelize.col('id')), 'count']
    ],
    group: ['document_type']
  });
  
  const total = await this.count({
    where: {
      created_at: { [Op.between]: [startDate, endDate] }
    }
  });
  
  return { byType, total };
};

/**
 * Récupère les derniers documents générés
 */
Document.getRecent = async function(limit = 10) {
  return await this.findAll({
    where: { status: { [Op.ne]: 'cancelled' } },
    limit,
    order: [['created_at', 'DESC']],
    include: ['employee', 'generator']
  });
};

// ============================================
// HOOKS
// ============================================

Document.beforeCreate(async (document) => {
  // Générer le numéro officiel si non fourni
  if (!document.official_number && document.reference_number) {
    const date = new Date(document.issue_date || Date.now());
    const year = date.getFullYear();
    document.official_number = `${document.reference_number}/${year}/MEDD/SG/DRH`;
  }
  
  // Générer le titre si non fourni
  if (!document.title) {
    const typeLabels = {
      'certificat_administratif': 'Certificat Administratif',
      'attestation_non_interruption': 'Attestation de Non Interruption de Service',
      'attestation_prise_service': 'Attestation de Prise de Service',
      'certificat_conge': 'Certificat de Congé',
      'decision_conge': 'Décision de Congé',
      'fiche_jouissance': 'Fiche de Jouissance'
    };
    document.title = typeLabels[document.document_type] || document.document_type;
  }
});

// ============================================
// EXPORT
// ============================================

module.exports = Document;