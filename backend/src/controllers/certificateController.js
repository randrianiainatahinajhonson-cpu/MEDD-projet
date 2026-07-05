// src/controllers/certificateController.js
const { Certificate, Employee, User } = require('../models');
const pdfService = require('../services/pdfService');
const documentService = require('../services/documentService');
const templateManager = require('../templates');
const {
  sendSuccess,
  sendError,
  sendNotFound,
  getPagination,
  buildPagination
} = require('../utils/apiResponse');
const path = require('path');
const fs = require('fs');

// Générer un certificat
const generateCertificate = async (req, res) => {
  try {
    const { employee_id, certificate_type, issue_date, custom_content } = req.body;
    const userId = req.user.id;

    const employee = await Employee.findByPk(employee_id);
    if (!employee) {
      return sendNotFound(res, 'Employé non trouvé');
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

    return sendSuccess(res, {
      id: certificate.id,
      certificate_number: certificateNumber,
      pdf_path: `/uploads/certificates/${path.basename(pdfPath)}`,
      issue_date: certificate.issue_date
    }, { statusCode: 201 });
  } catch (error) {
    return sendError(res, error, { logLabel: 'Generate certificate error:' });
  }
};

// Télécharger PDF
const downloadCertificate = async (req, res) => {
  try {
    const certificate = await Certificate.findByPk(req.params.id);
    if (!certificate || !certificate.pdf_path) {
      return sendNotFound(res, 'Certificat non trouvé');
    }

    await certificate.update({ download_count: certificate.download_count + 1, status: 'downloaded' });

    res.download(certificate.pdf_path);
  } catch (error) {
    return sendError(res, error, { logLabel: 'Download error:' });
  }
};

// Liste des certificats
const getCertificates = async (req, res) => {
  try {
    const { page, limit, offset } = getPagination(req.query, { defaultLimit: 20 });

    const { count, rows } = await Certificate.findAndCountAll({
      include: [{ model: Employee, as: 'employee', attributes: ['id', 'im', 'full_name', 'fonction', 'direction'] }],
      limit,
      offset,
      order: [['created_at', 'DESC']]
    });

    return sendSuccess(res, rows, { pagination: buildPagination(count, page, limit) });
  } catch (error) {
    return sendError(res, error);
  }
};

// Supprimer certificat
const deleteCertificate = async (req, res) => {
  try {
    const certificate = await Certificate.findByPk(req.params.id);
    if (!certificate) {
      return sendNotFound(res, 'Certificat non trouvé');
    }
    await certificate.destroy();
    return sendSuccess(res, undefined, { message: 'Certificat supprimé' });
  } catch (error) {
    return sendError(res, error);
  }
};

module.exports = {
  generateCertificate,
  downloadCertificate,
  getCertificates,
  deleteCertificate
};
