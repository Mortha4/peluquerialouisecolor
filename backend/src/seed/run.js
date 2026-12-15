const { loadConfig } = require('../config/environment');
const { initializeDatabase } = require('../database/connection');
const { seedCatalog } = require('./seedCatalog');

const config = loadConfig();
const database = initializeDatabase(config.databasePath);

try {
  const result = seedCatalog(database);
  console.info(`Catálogo inicial: ${result.inserted} agregados; ${result.total} productos revisados.`);
} finally {
  database.close();
}
