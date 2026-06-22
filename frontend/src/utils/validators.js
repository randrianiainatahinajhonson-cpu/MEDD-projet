/**
 * Valide la structure de l'Email de session
 */
export const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };
  
  /**
   * Valide le Numéro Matricule (IM) des agents du MEDD
   * Doit être une chaîne numérique d'au moins 5 à 8 caractères
   */
  export const validateIM = (im) => {
    if (!im) return false;
    const cleaned = im.toString().trim();
    const isNumeric = /^\d+$/.test(cleaned);
    return isNumeric && cleaned.length >= 5 && cleaned.length <= 8;
  };
  
  /**
   * Vérifie la cohérence chronologique d'une période de congé
   */
  export const validateLeaveDates = (startDate, endDate) => {
    if (!startDate || !endDate) return false;
    const start = new Date(startDate);
    const end = new Date(endDate);
    return end >= start;
  };