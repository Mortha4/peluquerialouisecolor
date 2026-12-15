class Product {
  constructor(row) {
    this.id = row.id;
    this.nombre = row.nombre;
    this.marca = {
      id: row.marca_id_dto,
      nombre: row.marca_nombre,
    };
    this.categoria = {
      id: row.categoria_id_dto,
      nombre: row.categoria_nombre,
      slug: row.categoria_slug,
    };
    this.descripcion = row.descripcion;
    this.precio = row.precio === null ? null : Number(row.precio);
    this.precio_transferencia = row.precio_transferencia === null
      ? null
      : Number(row.precio_transferencia);
    this.imagen = row.imagen;
    this.presentacion = row.presentacion;
    this.activo = Boolean(row.activo);
    this.fecha_creacion = row.fecha_creacion;
    this.fecha_actualizacion = row.fecha_actualizacion;
  }
}

module.exports = { Product };
