const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const schemaPath = path.join(__dirname, 'schema.sql');

function initializeDatabase(databasePath) {
  if (databasePath !== ':memory:') {
    fs.mkdirSync(path.dirname(databasePath), { recursive: true });
  }

  const database = new DatabaseSync(databasePath);
  database.exec('PRAGMA foreign_keys = ON;');
  database.exec('PRAGMA busy_timeout = 5000;');
  if (databasePath !== ':memory:') {
    database.exec('PRAGMA journal_mode = WAL;');
  }
  database.exec(fs.readFileSync(schemaPath, 'utf8'));
  return database;
}

module.exports = { initializeDatabase };
