class Brand {
  constructor(row) {
    this.id = row.id;
    this.nombre = row.nombre;
    this.descripcion = row.descripcion;
    this.activo = Boolean(row.activo);
  }
}

module.exports = { Brand };
