const fs = require('node:fs');
const path = require('node:path');
const { ApiError } = require('../exceptions/apiError');

const IMAGE_PREFIX = /^\/(?:frontend\/)?assets\/images\/([^/?#]+)$/;

function normalizeProductImage(value, projectRoot) {
  if (typeof value !== 'string') {
    throw ApiError.badRequest('La imagen debe ser una ruta local válida.', [
      { field: 'imagen', message: 'Usá una ruta local dentro de frontend/assets/images.' },
    ]);
  }

  const match = IMAGE_PREFIX.exec(value);
  if (!match) {
    throw ApiError.badRequest('La imagen debe ser una ruta local válida.', [
      { field: 'imagen', message: 'No se admiten URLs externas ni rutas fuera de frontend/assets/images.' },
    ]);
  }

  let filename;
  try {
    filename = decodeURIComponent(match[1]);
  } catch {
    throw ApiError.badRequest('La ruta de imagen contiene una codificación inválida.', [
      { field: 'imagen', message: 'La ruta debe estar codificada como una URL válida.' },
    ]);
  }

  if (/[\\/]/.test(filename) || path.basename(filename) !== filename || !/\.(webp|png|jpe?g|avif)$/i.test(filename)) {
    throw ApiError.badRequest('La imagen debe ser un archivo local permitido.', [
      { field: 'imagen', message: 'El archivo debe ser una imagen dentro de frontend/assets/images.' },
    ]);
  }

  const imagesRoot = path.resolve(projectRoot, 'frontend', 'assets', 'images');
  const absolutePath = path.resolve(imagesRoot, filename);
  if (!absolutePath.startsWith(`${imagesRoot}${path.sep}`) || !fs.existsSync(absolutePath) || !fs.statSync(absolutePath).isFile()) {
    throw ApiError.badRequest('La imagen indicada no existe.', [
      { field: 'imagen', message: 'La ruta debe apuntar a una imagen existente del proyecto.' },
    ]);
  }

  return `/frontend/assets/images/${encodeURIComponent(filename)}`;
}

module.exports = { normalizeProductImage };
