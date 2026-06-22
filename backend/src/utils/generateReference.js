// backend/src/utils/generateReference.js
class ReferenceGenerator {
    static generate(documentType, employeeId, year = new Date().getFullYear()) {
      const typeMap = {
        CERTIFICAT_ADMIN: 'CA',
        PRISE_SERVICE: 'PS',
        NON_INTERRUPTION: 'NI'
      };
      
      const prefix = typeMap[documentType] || 'DOC';
      const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
      const date = new Date();
      const day = date.getDate().toString().padStart(2, '0');
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      
      return `${prefix}-${day}${month}${year.toString().slice(-2)}-${random}`;
    }
    
    static formatOfficial(reference, ministry = 'MEDD', department = 'SG/DRH') {
      return `${reference}/${ministry}/${department}`;
    }
  }
  
  module.exports = ReferenceGenerator;