// src/utils/documentUtils.js

/**
 * Formate une valeur de date en DD/MM/YYYY (format français).
 */
export const formatDate = (value) => {
  if (!value) return '...................';

  if (value instanceof Date) {
    if (isNaN(value.getTime())) return '...................';
    return value.toLocaleDateString('fr-FR');
  }

  const str = String(value).split('T')[0];
  const parts = str.split('-');
  if (parts.length === 3 && parts[0].length === 4) {
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  return str || '...................';
};

/**
* ✅ AJOUTER CET ALIAS pour compatibilité avec les templates
* formatDateFR est un alias de formatDate
*/
export const formatDateFR = formatDate;

/**
* Détermine la civilité (Monsieur / Madame / M./Mme)
*/
export const getGender = (employee = {}) => {
  const g = employee?.gender ?? employee?.genre ?? employee?.sexe ?? '';
  const lower = String(g).toLowerCase().trim();

  const feminine  = ['f', 'féminin', 'feminin', 'madame', 'mme', '2'];
  const masculine = ['m', 'masculin', 'monsieur', 'mr', 'm.', 'h', 'homme', '1'];

  if (feminine.includes(lower))  return 'Madame';
  if (masculine.includes(lower)) return 'Monsieur';
  return 'M./Mme';
};