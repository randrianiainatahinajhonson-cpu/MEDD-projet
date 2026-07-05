// src/controllers/certificateController.js
const { Certificate, Employee, User } = require('../models');
const pdfService = require('../services/pdfService');
const documentService = require('../services/documentService');
const templateManager = require('../templates');
const logger = require('../config/logger');
const path = require('path');
const fs = require('fs');

// Générer un certificat
const generateCertificate = async (req, res) => {
  try {
    const { employee_id, certificate_type, issue_date, custom_content } = req.body;
    const userId = req.user.id;

    const employee = await Employee.findByPk(employee_id);
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employé non trouvé' });
    }

    // Générer HTML à partir du template
    const html = templateManager.generateHTML(certificate_type, employee, {
      issue_date: issue_date || new Date().toISOString().split('T')[0],
      custom_content
    });

    // Générer PDF
    const pdfPath = await pdfService.generateFromHtml(html, null);
    const certificateNumber = documentService.generateCertificateNumber(certificate_type, employee.id);

    // Sauvegarder en base
    const certificate = await Certificate.create({
      employee_id: employee.id,
      certificate_number: certificateNumber,
      certificate_type,
      issue_date: issue_date || new Date().toISOString().split('T')[0],
      content_snapshot: html,
      pdf_path: pdfPath,
      generated_by: userId,
      status: 'generated'
    });

    res.status(201).json({
      success: true,
      data: {
        id: certificate.id,
        certificate_number: certificateNumber,
        pdf_path: `/uploads/certificates/${path.basename(pdfPath)}`,
        issue_date: certificate.issue_date
      }
    });
  } catch (error) {
    logger.error('Generate certificate error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Télécharger PDF
const downloadCertificate = async (req, res) => {
  try {
    const certificate = await Certificate.findByPk(req.params.id);
    if (!certificate || !certificate.pdf_path) {
      return res.status(404).json({ success: false, message: 'Certificat non trouvé' });
    }

    await certificate.update({ download_count: certificate.download_count + 1, status: 'downloaded' });

    res.download(certificate.pdf_path);
  } catch (error) {
    logger.error('Download error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Liste des certificats
const getCertificates = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const offset = (page - 1) * limit;

    const { count, rows } = await Certificate.findAndCountAll({
      include: [{ model: Employee, as: 'employee', attributes: ['id', 'im', 'full_name', 'fonction', 'direction'] }],
      limit,
      offset,
      order: [['created_at', 'DESC']]
    });

    res.json({
      success: true,
      data: rows,
      pagination: { total: count, page, totalPages: Math.ceil(count / limit), limit }
    });
  } catch (error) {
    logger.error('Get certificates error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Supprimer certificat
const deleteCertificate = async (req, res) => {
  try {
    const certificate = await Certificate.findByPk(req.params.id);
    if (!certificate) {
      return res.status(404).json({ success: false, message: 'Certificat non trouvé' });
    }
    await certificate.destroy();
    res.json({ success: true, message: 'Certificat supprimé' });
  } catch (error) {
    logger.error('Delete certificate error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  generateCertificate,
  downloadCertificate,
  getCertificates,
  deleteCertificate
};