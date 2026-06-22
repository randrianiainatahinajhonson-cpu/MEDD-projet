const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('fr-FR');
  };
  
  const formatDateTime = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleString('fr-FR');
  };
  
  const generateRandomString = (length = 8) => {
    return Math.random().toString(36).substring(2, 2 + length).toUpperCase();
  };
  
  module.exports = {
    formatDate,
    formatDateTime,
    generateRandomString
  };