const { Product } = require('../models/product');

const ORDER_BY = Object.freeze({
  default: 'p.id ASC',
  precio_asc: 'p.precio IS NULL ASC, p.precio ASC, p.id ASC',
  precio_desc: 'p.precio IS NULL ASC, p.precio DESC, p.id ASC',
  nombre_asc: 'p.nombre COLLATE NOCASE ASC, p.id ASC',
});

const PRODUCT_SELECT = `
  SELECT p.*,
    m.id AS marca_id_dto,
    m.nombre AS marca_nombre,
    c.id AS categoria_id_dto,
    c.nombre AS categoria_nombre,
    c.slug AS categoria_slug
  FROM productos p
  JOIN marcas m ON m.id = p.marca_id
  JOIN categorias c ON c.id = p.categoria_id
`;

class ProductsRepository {
  constructor(database) {
    this.database = database;
  }

  list(filters) {
    const { where, values } = this.buildWhere(filters);
    const orderBy = ORDER_BY[filters.orden] || ORDER_BY.default;
    const counts = this.database.prepare(`
      SELECT COUNT(*) AS total, COUNT(p.precio) AS priced_total
      FROM productos p
      JOIN marcas m ON m.id = p.marca_id
      JOIN categorias c ON c.id = p.categoria_id
      ${where}
    `).get(...values);
    const rows = this.database.prepare(`
      ${PRODUCT_SELECT}
      ${where}
      ORDER BY ${orderBy}
      LIMIT ? OFFSET ?
    `).all(...values, filters.limit, (filters.page - 1) * filters.limit);

    return {
      data: rows.map((row) => new Product(row)),
      total: counts.total,
      pricedTotal: counts.priced_total,
    };
  }

  findById(id, includeInactive = false) {
    const activeClause = includeInactive ? '' : 'AND p.activo = 1';
    const row = this.database.prepare(`
      ${PRODUCT_SELECT}
      WHERE p.id = ? ${activeClause}
      LIMIT 1
    `).get(id);
    return row ? new Product(row) : null;
  }

  findBrandById(id) {
    return this.database.prepare('SELECT id, nombre, activo FROM marcas WHERE id = ?').get(id) || null;
  }

  findCategoryById(id) {
    return this.database.prepare('SELECT id, nombre, activo FROM categorias WHERE id = ?').get(id) || null;
  }

  create(product) {
    const result = this.database.prepare(`
      INSERT INTO productos (
        nombre, marca_id, descripcion, precio, precio_transferencia,
        imagen, presentacion, categoria_id, activo
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      product.nombre,
      product.marca_id,
      product.descripcion,
      product.precio,
      product.precio_transferencia,
      product.imagen,
      product.presentacion,
      product.categoria_id,
      Number(product.activo),
    );
    return this.findById(Number(result.lastInsertRowid), true);
  }

  update(id, product) {
    this.database.prepare(`
      UPDATE productos
      SET nombre = ?,
        marca_id = ?,
        descripcion = ?,
        precio = ?,
        precio_transferencia = ?,
        imagen = ?,
        presentacion = ?,
        categoria_id = ?,
        activo = ?,
        fecha_actualizacion = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
      WHERE id = ?
    `).run(
      product.nombre,
      product.marca_id,
      product.descripcion,
      product.precio,
      product.precio_transferencia,
      product.imagen,
      product.presentacion,
      product.categoria_id,
      Number(product.activo),
      id,
    );
    return this.findById(id, true);
  }

  deactivate(id) {
    return this.database.prepare(`
      UPDATE productos
      SET activo = 0, fecha_actualizacion = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
      WHERE id = ?
    `).run(id).changes > 0;
  }

  seed(product) {
    return this.database.prepare(`
      INSERT INTO productos (
        nombre, marca_id, descripcion, precio, precio_transferencia,
        imagen, presentacion, categoria_id, activo
      ) VALUES (?, ?, NULL, NULL, NULL, ?, ?, ?, 1)
      ON CONFLICT(nombre, marca_id) DO NOTHING
    `).run(
      product.nombre,
      product.marca_id,
      product.imagen,
      product.presentacion,
      product.categoria_id,
    ).changes > 0;
  }

  buildWhere(filters) {
    const clauses = ['p.activo = 1', 'm.activo = 1', 'c.activo = 1'];
    const values = [];
    if (filters.busqueda) {
      clauses.push('INSTR(LOWER(p.nombre), LOWER(?)) > 0');
      values.push(filters.busqueda);
    }
    if (filters.categoria) {
      clauses.push('(LOWER(c.slug) = LOWER(?) OR LOWER(c.nombre) = LOWER(?))');
      values.push(filters.categoria, filters.categoria);
    }
    if (filters.marca) {
      clauses.push('LOWER(m.nombre) = LOWER(?)');
      values.push(filters.marca);
    }
    return { where: `WHERE ${clauses.join(' AND ')}`, values };
  }
}

module.exports = { ProductsRepository };
