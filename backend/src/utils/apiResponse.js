// src/utils/apiResponse.js
// Utilitaires partagés pour homogénéiser les réponses HTTP et la pagination
// des contrôleurs, afin d'éviter la duplication des mêmes blocs de code.
const logger = require('../config/logger');

/**
 * Envoie une réponse de succès normalisée.
 *
 * @param {import('express').Response} res
 * @param {*} data - Charge utile renvoyée sous la clé `data`.
 * @param {{ message?: string, statusCode?: number, pagination?: object }} [options]
 */
const sendSuccess = (res, data, { message, statusCode = 200, pagination } = {}) => {
  const body = { success: true };
  if (message !== undefined) body.message = message;
  if (data !== undefined) body.data = data;
  if (pagination !== undefined) body.pagination = pagination;
  return res.status(statusCode).json(body);
};

/**
 * Journalise et envoie une réponse d'erreur normalisée.
 *
 * @param {import('express').Response} res
 * @param {Error} error
 * @param {{ logLabel?: string, message?: string, statusCode?: number, extra?: object }} [options]
 */
const sendError = (res, error, { logLabel, message, statusCode = 500, extra } = {}) => {
  if (logLabel) logger.error(logLabel, error);
  const body = {
    success: false,
    message: message || (error && error.message) || 'Erreur serveur'
  };
  if (extra) Object.assign(body, extra);
  return res.status(statusCode).json(body);
};

/**
 * Réponse 404 normalisée.
 */
const sendNotFound = (res, message = 'Ressource non trouvée') =>
  res.status(404).json({ success: false, message });

/**
 * Extrait et normalise les paramètres de pagination de la query string.
 *
 * @param {object} [query]
 * @param {{ defaultLimit?: number, maxLimit?: number }} [options]
 * @returns {{ page: number, limit: number, offset: number }}
 */
const getPagination = (query = {}, { defaultLimit = 10, maxLimit } = {}) => {
  const page = Math.max(1, parseInt(query.page) || 1);
  let limit = parseInt(query.limit) || defaultLimit;
  if (maxLimit) limit = Math.min(maxLimit, limit);
  const offset = (page - 1) * limit;
  return { page, limit, offset };
};

/**
 * Construit l'objet de pagination renvoyé au client.
 */
const buildPagination = (count, page, limit) => ({
  total: count,
  page,
  totalPages: Math.ceil(count / limit),
  limit
});

/**
 * Transforme une erreur Sequelize en message lisible.
 */
const formatSequelizeError = (error) => {
  if (error.name === 'SequelizeUniqueConstraintError') {
    const field = error.errors?.[0]?.path || 'champ';
    return `La valeur existe déjà pour le champ "${field}".`;
  }
  if (error.name === 'SequelizeValidationError') {
    return error.errors.map(e => e.message).join(', ');
  }
  return error.message || 'Erreur inconnue';
};

module.exports = {
  sendSuccess,
  sendError,
  sendNotFound,
  getPagination,
  buildPagination,
  formatSequelizeError
};
