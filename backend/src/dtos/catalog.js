function productDto(product) {
  return {
    id: product.id,
    nombre: product.nombre,
    marca: { ...product.marca },
    categoria: { ...product.categoria },
    descripcion: product.descripcion,
    precio: product.precio,
    precio_transferencia: product.precio_transferencia,
    imagen: product.imagen,
    presentacion: product.presentacion,
    activo: product.activo,
    fecha_creacion: product.fecha_creacion,
    fecha_actualizacion: product.fecha_actualizacion,
  };
}

function categoryDto(category) {
  return {
    id: category.id,
    nombre: category.nombre,
    slug: category.slug,
    descripcion: category.descripcion,
    activo: category.activo,
    productos_count: category.productos_count,
  };
}

function brandDto(brand) {
  return {
    id: brand.id,
    nombre: brand.nombre,
    descripcion: brand.descripcion,
    activo: brand.activo,
  };
}

module.exports = { productDto, categoryDto, brandDto };
