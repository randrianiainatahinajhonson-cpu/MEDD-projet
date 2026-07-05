// backend/test/apiResponse.test.js
const test = require('node:test');
const assert = require('node:assert');

const {
  sendSuccess,
  sendError,
  sendNotFound,
  getPagination,
  buildPagination,
  formatSequelizeError
} = require('../src/utils/apiResponse');

// Fabrique un faux objet res capturant status/json.
const mockRes = () => {
  const res = { statusCode: 200, body: undefined };
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (body) => {
    res.body = body;
    return res;
  };
  return res;
};

test('sendSuccess renvoie une enveloppe de succès par défaut en 200', () => {
  const res = mockRes();
  sendSuccess(res, { id: 1 });
  assert.strictEqual(res.statusCode, 200);
  assert.deepStrictEqual(res.body, { success: true, data: { id: 1 } });
});

test('sendSuccess ajoute message/pagination et respecte le statusCode', () => {
  const res = mockRes();
  sendSuccess(res, [1, 2], { message: 'ok', statusCode: 201, pagination: { total: 2 } });
  assert.strictEqual(res.statusCode, 201);
  assert.deepStrictEqual(res.body, {
    success: true,
    message: 'ok',
    data: [1, 2],
    pagination: { total: 2 }
  });
});

test('sendSuccess omet data quand il est undefined', () => {
  const res = mockRes();
  sendSuccess(res, undefined, { message: 'supprimé' });
  assert.deepStrictEqual(res.body, { success: true, message: 'supprimé' });
});

test('sendError utilise le message de l\'erreur par défaut en 500', () => {
  const res = mockRes();
  sendError(res, new Error('boom'));
  assert.strictEqual(res.statusCode, 500);
  assert.deepStrictEqual(res.body, { success: false, message: 'boom' });
});

test('sendError applique message/statusCode/extra fournis', () => {
  const res = mockRes();
  sendError(res, new Error('boom'), { message: 'échec', statusCode: 400, extra: { error: 'boom' } });
  assert.strictEqual(res.statusCode, 400);
  assert.deepStrictEqual(res.body, { success: false, message: 'échec', error: 'boom' });
});

test('sendNotFound renvoie un 404 normalisé', () => {
  const res = mockRes();
  sendNotFound(res, 'Employé non trouvé');
  assert.strictEqual(res.statusCode, 404);
  assert.deepStrictEqual(res.body, { success: false, message: 'Employé non trouvé' });
});

test('getPagination applique les valeurs par défaut', () => {
  assert.deepStrictEqual(getPagination({}), { page: 1, limit: 10, offset: 0 });
});

test('getPagination calcule offset et respecte defaultLimit', () => {
  assert.deepStrictEqual(
    getPagination({ page: '3', limit: '20' }, { defaultLimit: 5 }),
    { page: 3, limit: 20, offset: 40 }
  );
});

test('getPagination borne la limite avec maxLimit et force page >= 1', () => {
  assert.deepStrictEqual(
    getPagination({ page: '0', limit: '500' }, { maxLimit: 100 }),
    { page: 1, limit: 100, offset: 0 }
  );
});

test('buildPagination construit total/page/totalPages/limit', () => {
  assert.deepStrictEqual(buildPagination(25, 2, 10), {
    total: 25,
    page: 2,
    totalPages: 3,
    limit: 10
  });
});

test('formatSequelizeError gère les contraintes d\'unicité', () => {
  const err = { name: 'SequelizeUniqueConstraintError', errors: [{ path: 'email' }] };
  assert.strictEqual(formatSequelizeError(err), 'La valeur existe déjà pour le champ "email".');
});

test('formatSequelizeError concatène les erreurs de validation', () => {
  const err = { name: 'SequelizeValidationError', errors: [{ message: 'a' }, { message: 'b' }] };
  assert.strictEqual(formatSequelizeError(err), 'a, b');
});

test('formatSequelizeError retombe sur le message générique', () => {
  assert.strictEqual(formatSequelizeError(new Error('autre')), 'autre');
});
