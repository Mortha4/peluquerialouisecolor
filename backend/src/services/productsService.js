const { productDto } = require('../dtos/catalog');
const { ApiError } = require('../exceptions/apiError');
const { normalizeProductImage } = require('../utils/productImage');

const ALLOWED_FIELDS = new Set([
  'nombre',
  'marca_id',
  'categoria_id',
  'descripcion',
  'precio',
  'precio_transferencia',
  'imagen',
  'presentacion',
  'activo',
]);
const ALLOWED_ORDERS = new Set(['precio_asc', 'precio_desc', 'nombre_asc']);
const MAX_LIMIT = 100;

function validationError(field, message) {
  return { field, message };
}

function parseInteger(value, field, fallback, minimum, maximum = Number.MAX_SAFE_INTEGER) {
  if (value === undefined || value === null || value === '') return fallback;
  if (!/^\d+$/.test(String(value))) {
    throw ApiError.badRequest(`${field} debe ser un entero válido.`, [validationError(field, 'Usá un número entero.')]);
  }
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < minimum || number > maximum) {
    throw ApiError.badRequest(`${field} está fuera del rango permitido.`, [
      validationError(field, `El valor debe estar entre ${minimum} y ${maximum}.`),
    ]);
  }
  return number;
}

function parseOptionalText(value, field, maxLength) {
  if (value === undefined || value === null) return null;
  if (typeof value !== 'string') {
    throw ApiError.badRequest(`${field} debe ser texto o null.`, [validationError(field, 'Valor inválido.')]);
  }
  const normalized = value.trim();
  if (normalized.length > maxLength) {
    throw ApiError.badRequest(`${field} supera el largo permitido.`, [
      validationError(field, `Máximo ${maxLength} caracteres.`),
    ]);
  }
  return normalized || null;
}

function parsePrice(value, field) {
  if (value === undefined || value === null) return null;
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 999999999.99) {
    throw ApiError.badRequest(`${field} debe ser un número no negativo o null.`, [
      validationError(field, 'Ingresá un precio válido, sin valores negativos.'),
    ]);
  }
  if (Number(value.toFixed(2)) !== value) {
    throw ApiError.badRequest(`${field} admite hasta dos decimales.`, [
      validationError(field, 'Usá como máximo dos decimales.'),
    ]);
  }
  return value;
}

class ProductsService {
  constructor({ productsRepository, projectRoot }) {
    this.productsRepository = productsRepository;
    this.projectRoot = projectRoot;
  }

  list(query) {
    const page = parseInteger(query.page, 'page', 1, 1);
    const limit = parseInteger(query.limit, 'limit', 12, 1, MAX_LIMIT);
    const busqueda = parseOptionalText(query.busqueda, 'busqueda', 100);
    const categoria = parseOptionalText(query.categoria, 'categoria', 100);
    const marca = parseOptionalText(query.marca, 'marca', 100);
    const orden = query.orden || '';

    if (orden && !ALLOWED_ORDERS.has(orden)) {
      throw ApiError.badRequest('El orden solicitado no es válido.', [
        validationError('orden', 'Usá precio_asc, precio_desc o nombre_asc.'),
      ]);
    }

    const result = this.productsRepository.list({ page, limit, busqueda, categoria, marca, orden });
    return {
      data: result.data.map(productDto),
      pagination: {
        page,
        limit,
        total: result.total,
        totalPages: Math.ceil(result.total / limit),
        pricedTotal: result.pricedTotal,
      },
    };
  }

  getById(idValue) {
    const product = this.productsRepository.findById(this.parseId(idValue));
    if (!product) throw ApiError.notFound('El producto solicitado no existe.');
    return productDto(product);
  }

  create(input) {
    const product = this.validateProduct(input, null);
    this.assertReferences(product);
    try {
      return productDto(this.productsRepository.create(product));
    } catch (error) {
      if (error.code === 'ERR_SQLITE_ERROR' && /UNIQUE constraint failed/i.test(error.message)) {
        throw ApiError.conflict('Ya existe un producto con ese nombre y marca.');
      }
      throw error;
    }
  }

  update(idValue, input) {
    const id = this.parseId(idValue);
    const current = this.productsRepository.findById(id, true);
    if (!current) throw ApiError.notFound('El producto solicitado no existe.');

    const product = this.validateProduct(input, current);
    this.assertReferences(product);
    try {
      return productDto(this.productsRepository.update(id, product));
    } catch (error) {
      if (error.code === 'ERR_SQLITE_ERROR' && /UNIQUE constraint failed/i.test(error.message)) {
        throw ApiError.conflict('Ya existe un producto con ese nombre y marca.');
      }
      throw error;
    }
  }

  deactivate(idValue) {
    const id = this.parseId(idValue);
    if (!this.productsRepository.findById(id, true)) {
      throw ApiError.notFound('El producto solicitado no existe.');
    }
    this.productsRepository.deactivate(id);
  }

  parseId(value) {
    if (!/^[1-9]\d*$/.test(String(value)) || !Number.isSafeInteger(Number(value))) {
      throw ApiError.badRequest('El identificador de producto debe ser un entero positivo.');
    }
    return Number(value);
  }

  validateProduct(input, current) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      throw ApiError.badRequest('El cuerpo debe ser un objeto JSON.');
    }

    const unknownFields = Object.keys(input).filter((key) => !ALLOWED_FIELDS.has(key));
    if (unknownFields.length > 0) {
      throw ApiError.badRequest('El cuerpo contiene campos no permitidos.', unknownFields.map((field) => (
        validationError(field, 'Campo desconocido.')
      )));
    }
    if (!current && !Object.hasOwn(input, 'nombre')) {
      throw ApiError.badRequest('El nombre del producto es obligatorio.', [
        validationError('nombre', 'Ingresá un nombre.'),
      ]);
    }
    if (current && Object.keys(input).length === 0) {
      throw ApiError.badRequest('Indicá al menos un campo para actualizar.');
    }

    const valueFor = (field, fallback) => (Object.hasOwn(input, field) ? input[field] : fallback);
    const nombreValue = valueFor('nombre', current?.nombre);
    if (typeof nombreValue !== 'string' || nombreValue.trim() === '' || nombreValue.trim().length > 180) {
      throw ApiError.badRequest('El nombre del producto es obligatorio y debe tener hasta 180 caracteres.', [
        validationError('nombre', 'Ingresá entre 1 y 180 caracteres.'),
      ]);
    }

    const marcaId = parseInteger(valueFor('marca_id', current?.marca.id), 'marca_id', null, 1);
    const categoriaId = parseInteger(valueFor('categoria_id', current?.categoria.id), 'categoria_id', null, 1);
    const imagenValue = valueFor('imagen', current?.imagen);
    const descripcion = parseOptionalText(valueFor('descripcion', current?.descripcion), 'descripcion', 5000);
    const presentacion = parseOptionalText(valueFor('presentacion', current?.presentacion), 'presentacion', 120);
    const precio = parsePrice(valueFor('precio', current?.precio), 'precio');
    const precioTransferencia = parsePrice(
      valueFor('precio_transferencia', current?.precio_transferencia),
      'precio_transferencia',
    );
    const activo = valueFor('activo', current?.activo ?? true);
    if (typeof activo !== 'boolean') {
      throw ApiError.badRequest('activo debe ser un booleano.', [
        validationError('activo', 'Usá true o false.'),
      ]);
    }

    return {
      nombre: nombreValue.trim(),
      marca_id: marcaId,
      categoria_id: categoriaId,
      descripcion,
      precio,
      precio_transferencia: precioTransferencia,
      imagen: normalizeProductImage(imagenValue, this.projectRoot),
      presentacion,
      activo,
    };
  }

  assertReferences(product) {
    const brand = this.productsRepository.findBrandById(product.marca_id);
    if (!brand || !brand.activo) {
      throw ApiError.badRequest('La marca indicada no existe o está inactiva.', [
        validationError('marca_id', 'Elegí una marca activa existente.'),
      ]);
    }
    const category = this.productsRepository.findCategoryById(product.categoria_id);
    if (!category || !category.activo) {
      throw ApiError.badRequest('La categoría indicada no existe o está inactiva.', [
        validationError('categoria_id', 'Elegí una categoría activa existente.'),
      ]);
    }
  }
}

module.exports = { ProductsService };
