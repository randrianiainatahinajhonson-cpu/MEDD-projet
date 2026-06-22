const XLSX = require('xlsx');
const { Employee, LeaveBalance } = require('../models');
const logger = require('../config/logger');
const fs = require('fs').promises;

const normalizeHeader = (str) =>
  String(str).trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '');

const FIELD_ALIASES = {
  im: ['IM', 'MATRICULE'],
  full_name: ['NOM_ET_PRENOM', 'NOM_COMPLET', 'FULL_NAME', 'NOM_PRENOM', 'NOM'],
  corps: ['CORPS'],
  categorie: ['CATEGORIE'],
  grade: ['GRADE'],
  fonction: ['FONCTION'],
  direction: ['DIRECTION'],
  indice: ['INDICE'],
  date_entree: ['DATE_ENTREE', 'DATE_ENTREE_DANS_L_ADMINISTRATION', 'DATE_RECRUTEMENT']
};

class ExcelService {
  buildHeaderMap(row) {
    const map = {};
    for (const key of Object.keys(row)) map[normalizeHeader(key)] = key;
    return map;
  }

  pick(row, headerMap, aliases) {
    for (const alias of aliases) {
      const realKey = headerMap[alias];
      if (realKey !== undefined) {
        const val = row[realKey];
        if (val !== undefined && val !== null && val !== '') return val;
      }
    }
    return undefined;
  }

  cleanString(val) {
    if (val === undefined || val === null) return null;
    return String(val).trim() || null;
  }

  async importEmployees(filePath) {
    try {
      const workbook = XLSX.readFile(filePath);
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json(worksheet, { defval: null });

      const results = { created: 0, updated: 0, errors: [] };
      if (data.length === 0) {
        await fs.unlink(filePath).catch(() => {});
        return results;
      }

      const headerMap = this.buildHeaderMap(data[0]);
      const seenIm = new Set(); // détecte les IM dupliqués DANS le fichier (ex: 508)

      for (let i = 0; i < data.length; i++) {
        const row = data[i];
        try {
          const im = String(this.pick(row, headerMap, FIELD_ALIASES.im) || '').trim();
          const fullName = String(this.pick(row, headerMap, FIELD_ALIASES.full_name) || '').trim();

          if (!im || !fullName) {
            results.errors.push({ ligne: i + 1, error: 'IM ou nom manquant', donnees: row });
            continue;
          }
          if (seenIm.has(im)) {
            results.errors.push({ ligne: i + 1, im, error: `IM ${im} en double dans le fichier — ligne ignorée` });
            continue;
          }
          seenIm.add(im);

          const employeeData = {
            im,
            full_name: fullName,
            corps: this.cleanString(this.pick(row, headerMap, FIELD_ALIASES.corps)),
            categorie: this.cleanString(this.pick(row, headerMap, FIELD_ALIASES.categorie)),
            grade: this.cleanString(this.pick(row, headerMap, FIELD_ALIASES.grade)),
            fonction: this.cleanString(this.pick(row, headerMap, FIELD_ALIASES.fonction)),
            direction: this.cleanString(this.pick(row, headerMap, FIELD_ALIASES.direction)),
            indice: this.cleanString(this.pick(row, headerMap, FIELD_ALIASES.indice)),
            date_entree: this.parseDate(this.pick(row, headerMap, FIELD_ALIASES.date_entree))
          };

          if (!employeeData.date_entree) {
            results.errors.push({ ligne: i + 1, im, error: "Date d'entrée invalide ou manquante" });
            continue;
          }

          const [employee, created] = await Employee.upsert(employeeData);
          if (created) {
            results.created++;
            await LeaveBalance.findOrCreate({
              where: { employee_id: employee.id, year: new Date().getFullYear() },
              defaults: {}
            });
          } else {
            results.updated++;
          }
        } catch (error) {
          results.errors.push({ ligne: i + 1, error: error.message });
        }
      }

      await fs.unlink(filePath).catch(() => {});
      return results;
    } catch (error) {
      logger.error('Excel import error:', error);
      throw new Error(`Import échoué: ${error.message}`);
    }
  }

  parseDate(value) {
    if (!value) return null;
    if (value instanceof Date) return value.toISOString().split('T')[0];
    if (typeof value === 'number') {
      const date = XLSX.SSF.parse_date_code(value);
      if (!date) return null;
      return `${date.y}-${String(date.m).padStart(2, '0')}-${String(date.d).padStart(2, '0')}`;
    }
    const d = new Date(value);
    return !isNaN(d.getTime()) ? d.toISOString().split('T')[0] : null;
  }

  async exportEmployees(employees) {
    const data = employees.map(emp => ({
      'IM': emp.im, 'NOM_COMPLET': emp.full_name, 'CORPS': emp.corps,
      'CATEGORIE': emp.categorie, 'GRADE': emp.grade, 'FONCTION': emp.fonction,
      'DIRECTION': emp.direction, 'INDICE': emp.indice, 'DATE_ENTREE': emp.date_entree, 'STATUT': emp.status
    }));
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Employes');
    return XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
  }
}

module.exports = new ExcelService();