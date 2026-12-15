class Category {
  constructor(row) {
    this.id = row.id;
    this.nombre = row.nombre;
    this.slug = row.slug;
    this.descripcion = row.descripcion;
    this.activo = Boolean(row.activo);
    this.productos_count = row.productos_count;
  }
}

module.exports = { Category };
