// src/services/pdfService.js
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs').promises;
const pdfConfig = require('../config/pdf.config');
const logger = require('../config/logger');

class PdfService {
  constructor() {
    this.browser = null;
    this.certificatesDir = pdfConfig.paths.certificates;
    this.tempDir = pdfConfig.paths.temp;
    this.initDirs();
  }

  async initDirs() {
    try {
      await fs.mkdir(this.certificatesDir, { recursive: true });
      await fs.mkdir(this.tempDir, { recursive: true });
      logger.info('✅ PDF directories initialized');
    } catch (error) {
      logger.error('Error creating PDF directories:', error);
      throw new Error(`Failed to initialize PDF directories: ${error.message}`);
    }
  }

  async getBrowser() {
    if (!this.browser) {
      try {
        this.browser = await puppeteer.launch({
          ...pdfConfig.puppeteer,
          headless: true
        });
        logger.info('✅ Puppeteer browser launched');
      } catch (error) {
        logger.error('Failed to launch browser:', error);
        throw error;
      }
    }
    return this.browser;
  }

  async generateFromHtml(html, outputPath = null) {
    try {
      const browser = await this.getBrowser();
      const page = await browser.newPage();
      
      // Configuration de la page
      await page.setViewport({ width: 1240, height: 1750 });
      await page.setContent(html, { 
        waitUntil: 'networkidle0',
        timeout: 30000 
      });
      
      // Génération du PDF
      const pdfBuffer = await page.pdf(pdfConfig.pdf);
      
      await page.close();
      
      // Sauvegarde si chemin fourni
      if (outputPath) {
        await fs.writeFile(outputPath, pdfBuffer);
        return outputPath;
      }
      
      // Sinon, sauvegarde dans le dossier certificates
      const filename = `certificat_${Date.now()}.pdf`;
      const fullPath = path.join(this.certificatesDir, filename);
      await fs.writeFile(fullPath, pdfBuffer);
      
      // Enregistrer la taille
      const stats = await fs.stat(fullPath);
      
      return {
        path: fullPath,
        size: stats.size,
        filename: filename
      };
    } catch (error) {
      logger.error('PDF generation error:', error);
      throw new Error(`Erreur de génération PDF: ${error.message}`);
    }
  }

  /**
   * Génère un PDF à partir d'un template
   */
  async generateFromTemplate(template, data, outputPath = null) {
    const html = this.renderTemplate(template, data);
    return await this.generateFromHtml(html, outputPath);
  }

  /**
   * Rendu d'un template avec des données
   */
  renderTemplate(template, data) {
    let html = template;
    for (const [key, value] of Object.entries(data)) {
      const regex = new RegExp(`{{${key}}}`, 'g');
      html = html.replace(regex, value || '');
    }
    return html;
  }

  /**
   * Fusionne plusieurs PDFs
   */
  async mergePDFs(pdfPaths, outputPath) {
    // TODO: Implémenter avec pdf-lib ou similar
    throw new Error('PDF merge not implemented yet');
  }

  /**
   * Nettoie les fichiers temporaires
   */
  async cleanupTempFiles() {
    const failures = [];
    try {
      const files = await fs.readdir(this.tempDir);
      const now = Date.now();
      
      for (const file of files) {
        try {
          const filePath = path.join(this.tempDir, file);
          const stats = await fs.stat(filePath);
          const age = now - stats.mtime.getTime();
          
          if (age > pdfConfig.cleanup.tempFilesMaxAge) {
            await fs.unlink(filePath);
            logger.debug(`Deleted temp file: ${file}`);
          }
        } catch (fileError) {
          failures.push({ file, error: fileError.message });
          logger.warn(`Failed to clean up temp file ${file}: ${fileError.message}`);
        }
      }
    } catch (error) {
      logger.error('Cleanup error: failed to read temp directory:', error);
      throw new Error(`Temp file cleanup failed: ${error.message}`);
    }
    if (failures.length > 0) {
      logger.warn(`Cleanup completed with ${failures.length} failure(s)`, failures);
    }
    return { cleaned: true, failures };
  }

  /**
   * Ferme le navigateur
   */
  async cleanup() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
      logger.info('✅ Puppeteer browser closed');
    }
  }
}

module.exports = new PdfService();