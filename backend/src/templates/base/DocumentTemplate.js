// backend/src/templates/base/DocumentTemplate.js
class DocumentTemplate {
    constructor() {
      this.styles = this.getStyles();
    }
    
    getStyles() {
      return `
        <style>
          @page {
            size: A4;
            margin: 2cm;
          }
          
          body {
            font-family: 'Times New Roman', Times, serif;
            margin: 0;
            padding: 0;
            background: white;
            color: #000;
          }
          
          .document-container {
            max-width: 100%;
            margin: 0 auto;
          }
          
          /* Header */
          .header {
            text-align: center;
            margin-bottom: 40px;
            border-bottom: 2px solid #1e3c72;
            padding-bottom: 20px;
          }
          
          .logo-section {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
          }
          
          .logo {
            text-align: center;
          }
          
          .logo-icon {
            font-size: 48px;
            margin-bottom: 5px;
          }
          
          .logo-text {
            font-size: 10px;
            font-weight: bold;
            color: #1e3c72;
          }
          
          .republic-title {
            font-size: 18px;
            font-weight: bold;
            text-transform: uppercase;
            margin-bottom: 5px;
          }
          
          .devise {
            font-size: 14px;
            font-style: italic;
            margin-bottom: 10px;
          }
          
          .secretariat {
            font-size: 14px;
            font-weight: bold;
            letter-spacing: 1px;
            margin-top: 10px;
          }
          
          .direction {
            font-size: 14px;
            font-weight: bold;
            letter-spacing: 1px;
          }
          
          /* Document Info */
          .document-number {
            text-align: right;
            font-size: 12px;
            margin: 30px 0;
            font-weight: bold;
          }
          
          /* Title */
          .document-title {
            text-align: center;
            font-size: 20px;
            font-weight: bold;
            text-transform: uppercase;
            text-decoration: underline;
            margin: 40px 0;
          }
          
          /* Content */
          .content {
            font-size: 14px;
            line-height: 1.8;
            text-align: justify;
            margin: 40px 0;
          }
          
          /* Signature */
          .signature-section {
            margin-top: 80px;
            text-align: right;
          }
          
          .date {
            margin-bottom: 40px;
            font-size: 14px;
          }
          
          .signature-title {
            font-size: 12px;
            margin-bottom: 5px;
          }
          
          .signature-name {
            font-size: 14px;
            font-weight: bold;
            margin-top: 10px;
          }
          
          /* Footer */
          .footer {
            margin-top: 60px;
            text-align: center;
            font-size: 10px;
            color: #666;
            border-top: 1px solid #ddd;
            padding-top: 20px;
          }
          
          @media print {
            body {
              margin: 0;
              padding: 0;
            }
            
            .document-container {
              margin: 0;
              padding: 0;
            }
          }
        </style>
      `;
    }
    
    renderHeader() {
      return `
        <div class="header">
          <div class="logo-section">
            <div class="logo">
              <div class="logo-icon">🇲🇬</div>
              <div class="logo-text">République de Madagascar</div>
            </div>
            <div class="logo">
              <div class="logo-icon">🌿</div>
              <div class="logo-text">MEDD</div>
            </div>
          </div>
          <div class="republic-title">République de Madagascar</div>
          <div class="devise">Fraternité - Justice - Travail</div>
          <div class="secretariat">SECRETARIAT GENERAL</div>
          <div class="direction">DIRECTION DES RESSOURCES HUMAINES</div>
        </div>
      `;
    }
    
    renderDocumentNumber(referenceNumber) {
      return `
        <div class="document-number">
          N° ${referenceNumber}
        </div>
      `;
    }
    
    renderTitle(title) {
      return `
        <div class="document-title">
          ${title}
        </div>
      `;
    }
    
    renderContent(content) {
      return `
        <div class="content">
          ${content}
        </div>
      `;
    }
    
    renderSignature(date, signatureName = 'Gildas RANDRIANASOLOMANA') {
      return `
        <div class="signature-section">
          <div class="date">
            Fait à Antananarivo, le ${date}
          </div>
          <div class="signature-title">
            Le Directeur des Ressources Humaines
          </div>
          <div class="signature-name">
            ${signatureName}
          </div>
        </div>
      `;
    }
    
    renderFooter() {
      return `
        <div class="footer">
          Document officiel du Ministère de l'Environnement et du Développement Durable
        </div>
      `;
    }
    
    renderFullDocument({ title, content, referenceNumber, date, signatureName }) {
      return `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8">
            <title>${title} - MEDD</title>
            ${this.styles}
          </head>
          <body>
            <div class="document-container">
              ${this.renderHeader()}
              ${this.renderDocumentNumber(referenceNumber)}
              ${this.renderTitle(title)}
              ${this.renderContent(content)}
              ${this.renderSignature(date, signatureName)}
              ${this.renderFooter()}
            </div>
          </body>
        </html>
      `;
    }
  }
  
  module.exports = DocumentTemplate;