const { loadConfig } = require('./config/environment');
const { initializeDatabase } = require('./database/connection');
const { seedCatalog } = require('./seed/seedCatalog');
const { createServer } = require('./http/app');

const config = loadConfig();
const database = initializeDatabase(config.databasePath);

try {
  const result = seedCatalog(database);
  console.info(`Catálogo inicial: ${result.inserted} agregados; ${result.total} productos revisados.`);
} catch (error) {
  database.close();
  throw error;
}

const server = createServer({ database, config });
server.listen(config.port, () => {
  console.info(`API de productos disponible en http://localhost:${config.port}`);
  if (!config.adminToken) {
    console.warn('ADMIN_API_TOKEN no está configurado; los cambios administrativos permanecen deshabilitados.');
  }
});

function shutdown() {
  server.close(() => {
    database.close();
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
