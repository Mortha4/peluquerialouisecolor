const { Brand } = require('../models/brand');

class BrandsRepository {
  constructor(database) {
    this.database = database;
  }

  listPublished() {
    return this.database.prepare(`
      SELECT DISTINCT m.id, m.nombre, m.descripcion, m.activo
      FROM marcas m
      JOIN productos p ON p.marca_id = m.id AND p.activo = 1
      WHERE m.activo = 1
      ORDER BY m.nombre COLLATE NOCASE ASC
    `).all().map((row) => new Brand(row));
  }

  findById(id) {
    const row = this.database.prepare(
      'SELECT id, nombre, descripcion, activo FROM marcas WHERE id = ? AND activo = 1',
    ).get(id);
    return row ? new Brand(row) : null;
  }

  findByName(name) {
    const row = this.database.prepare(
      'SELECT id, nombre, descripcion, activo FROM marcas WHERE nombre = ? COLLATE NOCASE',
    ).get(name);
    return row ? new Brand(row) : null;
  }

  ensure(name) {
    this.database.prepare(
      'INSERT INTO marcas (nombre) VALUES (?) ON CONFLICT(nombre) DO NOTHING',
    ).run(name);
    return this.findByName(name);
  }
}

module.exports = { BrandsRepository };
