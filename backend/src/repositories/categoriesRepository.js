const { Category } = require('../models/category');

class CategoriesRepository {
  constructor(database) {
    this.database = database;
  }

  listPublished() {
    return this.database.prepare(`
      SELECT c.id, c.nombre, c.slug, c.descripcion, c.activo,
        COUNT(p.id) AS productos_count
      FROM categorias c
      JOIN productos p ON p.categoria_id = c.id AND p.activo = 1
      WHERE c.activo = 1
      GROUP BY c.id
      ORDER BY c.nombre COLLATE NOCASE ASC
    `).all().map((row) => new Category(row));
  }

  findPublishedById(id) {
    const row = this.database.prepare(`
      SELECT c.id, c.nombre, c.slug, c.descripcion, c.activo,
        COUNT(p.id) AS productos_count
      FROM categorias c
      LEFT JOIN productos p ON p.categoria_id = c.id AND p.activo = 1
      WHERE c.id = ? AND c.activo = 1
      GROUP BY c.id
      HAVING COUNT(p.id) > 0
    `).get(id);
    return row ? new Category(row) : null;
  }

  findBySlug(slug) {
    const row = this.database.prepare(
      'SELECT id, nombre, slug, descripcion, activo FROM categorias WHERE slug = ? COLLATE NOCASE',
    ).get(slug);
    return row ? new Category(row) : null;
  }

  ensure(name, slug) {
    this.database.prepare(`
      INSERT INTO categorias (nombre, slug) VALUES (?, ?)
      ON CONFLICT(slug) DO NOTHING
    `).run(name, slug);
    return this.findBySlug(slug);
  }
}

module.exports = { CategoriesRepository };
