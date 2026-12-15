const fs = require('node:fs');
const path = require('node:path');

const backendRoot = path.resolve(__dirname, '../..');
const envFile = path.join(backendRoot, '.env');

if (fs.existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

function parsePort(value) {
  const port = Number(value);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new TypeError('PORT debe ser un entero entre 1 y 65535.');
  }
  return port;
}

function parseOrigin(value) {
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol) || url.origin !== value || value === '*') {
    throw new TypeError('FRONTEND_ORIGIN debe ser un origen HTTP/HTTPS exacto, sin rutas ni comodines.');
  }
  return url.origin;
}

function loadConfig(environment = process.env) {
  const databasePath = environment.DATABASE_PATH
    ? path.resolve(process.cwd(), environment.DATABASE_PATH)
    : path.join(backendRoot, 'data', 'catalog.sqlite');
  const apiBaseUrl = environment.API_BASE_URL?.trim().replace(/\/+$/, '') || '';

  if (apiBaseUrl) {
    const url = new URL(apiBaseUrl);
    if (!['http:', 'https:'].includes(url.protocol) || url.origin !== apiBaseUrl) {
      throw new TypeError('API_BASE_URL debe ser un origen HTTP/HTTPS sin rutas.');
    }
  }

  const adminToken = environment.ADMIN_API_TOKEN?.trim() || '';
  const readOnlyToken = environment.READ_ONLY_API_TOKEN?.trim() || '';
  if (adminToken && readOnlyToken && adminToken === readOnlyToken) {
    throw new TypeError('ADMIN_API_TOKEN y READ_ONLY_API_TOKEN deben ser diferentes.');
  }

  return Object.freeze({
    port: parsePort(environment.PORT ?? '3000'),
    databasePath,
    frontendOrigin: parseOrigin(environment.FRONTEND_ORIGIN ?? 'http://localhost:8000'),
    apiBaseUrl,
    adminToken,
    readOnlyToken,
  });
}

module.exports = { loadConfig };
