// src/services/documentService.js
const { Certificate, Employee } = require('../models');
const pdfService = require('./pdfService');
const templateManager = require('../templates');
const logger = require('../config/logger');

class DocumentService {
  generateCertificateNumber(type, employeeId) {
    const prefixes = {
      'administrative': 'CA',
      'non_interruption': 'NI',
      'prise_service': 'PS',
      'conge_validation': 'CV'
    };
    const prefix = prefixes[type] || 'DOC';
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `${prefix}-${year}${month}-${random}`;
  }

  async generateDocument({ type, employeeId, issueDate, customContent, userId }) {
    const employee = await Employee.findByPk(employeeId);
    if (!employee) throw new Error('EMPLOYEE_NOT_FOUND');

    const html = templateManager.generateHTML(type, employee, {
      issue_date: issueDate || new Date().toISOString().split('T')[0],
      custom_content: customContent
    });

    const pdfPath = await pdfService.generateFromHtml(html);
    const certificateNumber = this.generateCertificateNumber(type, employeeId);

    const certificate = await Certificate.create({
      employee_id: employeeId,
      certificate_number: certificateNumber,
      certificate_type: type,
      issue_date: issueDate || new Date().toISOString().split('T')[0],
      content_snapshot: html,
      pdf_path: pdfPath,
      generated_by: userId,
      status: 'generated'
    });

    return certificate;
  }

  async getDocuments({ page = 1, limit = 20, type, search }) {
    const where = {};
    if (type) where.certificate_type = type;
    
    const { count, rows } = await Certificate.findAndCountAll({
      where,
      include: [{ model: Employee, as: 'employee' }],
      limit,
      offset: (page - 1) * limit,
      order: [['created_at', 'DESC']]
    });

    return { data: rows, total: count, page, totalPages: Math.ceil(count / limit) };
  }
}

module.exports = new DocumentService();