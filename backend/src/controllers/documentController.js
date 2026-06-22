// backend/src/controllers/documentController.js
const { Document, Employee, User } = require('../models');
const { Op } = require('sequelize');
const logger = require('../config/logger');

const generateDocument = async (req, res) => {
  try {
    const { employee_id, type, options } = req.body;
    const userId = req.user.id;

    const employee = await Employee.findByPk(employee_id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employé non trouvé'
      });
    }

    const referenceNumber = `DOC-${Date.now()}-${employee.im || 'EMP'}`;

    const document = await Document.create({
      employee_id,
      generated_by: userId,
      document_type: type || 'certificat_administratif',
      reference_number: referenceNumber,
      issue_date: new Date(),
      title: `${type || 'Document'} - ${employee.full_name}`,
      content_html: `<p>Document généré pour ${employee.full_name}</p>`,
      content_text: `Document généré pour ${employee.full_name}`,
      status: 'generated',
      metadata: {
        employee_snapshot: {
          im: employee.im,
          full_name: employee.full_name,
          fonction: employee.fonction,
          direction: employee.direction
        },
        options: options || {}
      }
    });

    logger.info(`📄 Document généré: ${document.id} - ${type} pour ${employee.full_name}`);

    res.status(201).json({
      success: true,
      message: 'Document généré avec succès',
      data: {
        id: document.id,
        type: document.document_type,
        title: document.title,
        reference_number: document.reference_number,
        issue_date: document.issue_date,
        status: document.status,
        employee: {
          id: employee.id,
          im: employee.im,
          full_name: employee.full_name,
          fonction: employee.fonction,
          direction: employee.direction
        }
      }
    });
  } catch (error) {
    logger.error('❌ Generate document error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la génération du document',
      error: error.message
    });
  }
};

const getDocuments = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const { type, search, status } = req.query;

    const where = {};
    if (type) where.document_type = type;
    if (status) where.status = status;
    if (search) {
      where[Op.or] = [
        { reference_number: { [Op.like]: `%${search}%` } },
        { '$employee.full_name$': { [Op.like]: `%${search}%` } },
        { '$employee.im$': { [Op.like]: `%${search}%` } }
      ];
    }

    const { count, rows } = await Document.findAndCountAll({
      where,
      include: [
        {
          model: Employee,
          as: 'employee',
          attributes: ['id', 'im', 'full_name', 'fonction', 'direction']
        },
        {
          model: User,
          as: 'generator',
          attributes: ['id', 'email']
        }
      ],
      limit,
      offset,
      order: [['created_at', 'DESC']]
    });

    res.json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        page,
        totalPages: Math.ceil(count / limit),
        limit
      }
    });
  } catch (error) {
    logger.error('❌ Get documents error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des documents',
      error: error.message
    });
  }
};

// ✅ CORRECTION : Ajouter des logs et une gestion d'erreur complète
const getDocumentById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`🔍 Récupération du document ID: ${id}`);
    
    // Vérifier que l'ID est valide
    if (!id || isNaN(id)) {
      console.error(`❌ ID invalide: ${id}`);
      return res.status(400).json({
        success: false,
        message: 'ID de document invalide'
      });
    }

    const document = await Document.findByPk(id, {
      include: [
        {
          model: Employee,
          as: 'employee',
          attributes: ['id', 'im', 'full_name', 'fonction', 'direction', 'corps', 'categorie', 'grade', 'gender']
        },
        {
          model: User,
          as: 'generator',
          attributes: ['id', 'email']
        }
      ]
    });

    if (!document) {
      console.error(`❌ Document non trouvé: ${id}`);
      return res.status(404).json({
        success: false,
        message: 'Document non trouvé'
      });
    }

    console.log(`✅ Document trouvé: ${document.id} - ${document.document_type}`);
    
    // ✅ S'assurer que la réponse est bien formatée
    res.json({
      success: true,
      data: document
    });
  } catch (error) {
    console.error('❌ Erreur getDocumentById:', error);
    logger.error('❌ Get document by id error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du document',
      error: error.message
    });
  }
};

const deleteDocument = async (req, res) => {
  try {
    const document = await Document.findByPk(req.params.id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: 'Document non trouvé'
      });
    }

    await document.destroy();

    res.json({
      success: true,
      message: 'Document supprimé avec succès'
    });
  } catch (error) {
    logger.error('❌ Delete document error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression du document',
      error: error.message
    });
  }
};

module.exports = {
  generateDocument,
  getDocuments,
  getDocumentById,
  deleteDocument
};