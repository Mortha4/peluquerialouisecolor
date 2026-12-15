const crypto = require('node:crypto');
const { ApiError } = require('../exceptions/apiError');

function matchesToken(candidate, expected) {
  if (!expected) return false;
  const candidateHash = crypto.createHash('sha256').update(candidate).digest();
  const expectedHash = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(candidateHash, expectedHash);
}

function requireAdmin(request, config) {
  if (!config.adminToken) {
    throw ApiError.unavailable('Las operaciones administrativas están deshabilitadas hasta configurar ADMIN_API_TOKEN.');
  }

  const authorization = request.headers.authorization || '';
  const match = /^Bearer\s+([^\s]+)$/i.exec(authorization);
  if (!match) throw ApiError.unauthorized('Enviá un token Bearer válido.');

  const token = match[1];
  if (matchesToken(token, config.adminToken)) return;
  if (matchesToken(token, config.readOnlyToken)) {
    throw ApiError.forbidden('El token autenticado no tiene permisos de administración.');
  }
  throw ApiError.unauthorized('El token Bearer no es válido.');
}

module.exports = { requireAdmin };
