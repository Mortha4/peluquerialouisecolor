const http = require('node:http');
const path = require('node:path');
const { ApiError } = require('../exceptions/apiError');
const { toApiError, errorBody } = require('../exceptions/errorHandler');
const { ProductsController } = require('../controllers/productsController');
const { CatalogController } = require('../controllers/catalogController');
const { createCatalogServices } = require('../services/catalogServiceFactory');
const { requireAdmin } = require('../security/adminAuth');
const { openApiDocument } = require('../openapi');

const projectRoot = path.resolve(__dirname, '../../..');
const maxBodyBytes = 1024 * 1024;
const allowedMethods = 'GET, POST, PUT, DELETE, OPTIONS';
const allowedHeaders = 'Content-Type, Authorization';

function sendJson(response, status, payload) {
  response.statusCode = status;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.end(JSON.stringify(payload));
}

function setCommonHeaders(request, response, config) {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'no-referrer');
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('Vary', 'Origin');

  const origin = request.headers.origin;
  if (origin && origin !== config.frontendOrigin) {
    throw ApiError.forbidden('El origen no está permitido por la política CORS.');
  }
  if (origin) {
    response.setHeader('Access-Control-Allow-Origin', config.frontendOrigin);
    response.setHeader('Access-Control-Allow-Methods', allowedMethods);
    response.setHeader('Access-Control-Allow-Headers', allowedHeaders);
    response.setHeader('Access-Control-Max-Age', '600');
  }
}

function readJsonBody(request) {
  const contentType = request.headers['content-type'] || '';
  if (!/^application\/json(?:\s*;|$)/i.test(contentType)) {
    return Promise.reject(ApiError.badRequest('El cuerpo debe enviarse como application/json.'));
  }

  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let settled = false;

    request.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBodyBytes) {
        if (!settled) {
          settled = true;
          reject(new ApiError(413, 'payload_too_large', 'El cuerpo supera el tamaño máximo permitido.'));
        }
        return;
      }
      if (!settled) chunks.push(chunk);
    });

    request.on('end', () => {
      if (settled) return;
      settled = true;
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(ApiError.badRequest('El cuerpo no contiene JSON válido.'));
      }
    });

    request.on('error', (error) => {
      if (settled) return;
      settled = true;
      reject(error);
    });
  });
}

function docsPage() {
  return `<!doctype html><html lang="es"><meta charset="utf-8"><title>Catálogo API</title><body><h1>Louise Color's Catalog API</h1><p>Especificación OpenAPI: <a href="/api/openapi.json">/api/openapi.json</a></p></body></html>`;
}

function createRequestHandler({ database, config }) {
  const services = createCatalogServices(database, projectRoot);
  const products = new ProductsController(services.products);
  const catalog = new CatalogController({
    categoriesService: services.categories,
    brandsService: services.brands,
  });

  return async function handleRequest(request, response) {
    try {
      setCommonHeaders(request, response, config);
      if (request.method === 'OPTIONS') {
        response.statusCode = 204;
        response.end();
        return;
      }

      const url = new URL(request.url, 'http://localhost');
      const { pathname } = url;

      if (request.method === 'GET' && pathname === '/api/openapi.json') {
        const apiUrl = config.apiBaseUrl ? `${config.apiBaseUrl}/api` : '/api';
        sendJson(response, 200, { ...openApiDocument, servers: [{ url: apiUrl }] });
        return;
      }
      if (request.method === 'GET' && pathname === '/docs') {
        response.statusCode = 200;
        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        response.end(docsPage());
        return;
      }

      if (pathname === '/api/productos' && request.method === 'GET') {
        sendJson(response, 200, products.list(url));
        return;
      }
      if (pathname === '/api/productos' && request.method === 'POST') {
        requireAdmin(request, config);
        const result = products.create(await readJsonBody(request));
        sendJson(response, 201, result);
        return;
      }
      const productMatch = /^\/api\/productos\/([^/]+)$/.exec(pathname);
      if (productMatch) {
        const [, id] = productMatch;
        if (request.method === 'GET') {
          sendJson(response, 200, products.getById(id));
          return;
        }
        if (request.method === 'PUT') {
          requireAdmin(request, config);
          sendJson(response, 200, products.update(id, await readJsonBody(request)));
          return;
        }
        if (request.method === 'DELETE') {
          requireAdmin(request, config);
          products.deactivate(id);
          response.statusCode = 204;
          response.end();
          return;
        }
        throw new ApiError(405, 'method_not_allowed', 'El método no está permitido para este recurso.');
      }

      if (pathname === '/api/categorias' && request.method === 'GET') {
        sendJson(response, 200, catalog.listCategories());
        return;
      }
      const categoryMatch = /^\/api\/categorias\/([^/]+)$/.exec(pathname);
      if (categoryMatch && request.method === 'GET') {
        sendJson(response, 200, catalog.getCategory(categoryMatch[1]));
        return;
      }
      if (pathname === '/api/marcas' && request.method === 'GET') {
        sendJson(response, 200, catalog.listBrands());
        return;
      }

      const knownPath = pathname === '/api/productos'
        || pathname.startsWith('/api/productos/')
        || pathname === '/api/categorias'
        || pathname.startsWith('/api/categorias/')
        || pathname === '/api/marcas';
      if (knownPath) {
        throw new ApiError(405, 'method_not_allowed', 'El método no está permitido para este recurso.');
      }
      throw ApiError.notFound('La ruta solicitada no existe.');
    } catch (error) {
      const apiError = toApiError(error);
      if (response.headersSent) {
        response.destroy();
        return;
      }
      sendJson(response, apiError.status, errorBody(apiError));
    }
  };
}

function createServer(options) {
  return http.createServer(createRequestHandler(options));
}

module.exports = { createServer, createRequestHandler };
