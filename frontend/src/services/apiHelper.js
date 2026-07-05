// src/services/apiHelper.js
// Utilitaires partagés pour les services API du frontend afin d'éviter la
// duplication de la gestion d'erreurs et de la récupération du token.

/**
 * Exécute une requête et journalise les erreurs de façon homogène avant de les
 * relancer. Remplace les blocs try/catch répétés dans chaque service.
 *
 * @param {string} label - Libellé utilisé dans le message d'erreur.
 * @param {() => Promise<any>} requestFn - Fonction asynchrone à exécuter.
 * @returns {Promise<any>} Le résultat de requestFn.
 */
export const handleRequest = async (label, requestFn) => {
  try {
    return await requestFn();
  } catch (error) {
    console.error(`❌ Erreur ${label}:`, error.response?.data || error.message);
    throw error;
  }
};

/**
 * Récupère le token JWT stocké, quel que soit le nom de clé utilisé.
 * @returns {string|null}
 */
export const getAuthToken = () =>
  localStorage.getItem('token') || localStorage.getItem('medd_token');

/**
 * Construit les en-têtes d'autorisation à partir du token stocké.
 * @returns {{ Authorization: string } | {}}
 */
export const authHeaders = () => {
  const token = getAuthToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};
