const assert = require('node:assert/strict');
const { afterEach, beforeEach, test } = require('node:test');
const { initializeDatabase } = require('../src/database/connection');
const { seedCatalog } = require('../src/seed/seedCatalog');
const { createServer } = require('../src/http/app');

const config = {
  adminToken: 'test-admin-token',
  readOnlyToken: 'test-read-only-token',
  frontendOrigin: 'http://localhost:8000',
  apiBaseUrl: '',
};

let database;
let server;
let baseUrl;

beforeEach(async () => {
  database = initializeDatabase(':memory:');
  const seedResult = seedCatalog(database);
  assert.equal(seedResult.total, 9);
  assert.equal(seedResult.inserted, 9);

  server = createServer({ database, config });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

afterEach(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
  database.close();
});

async function getJson(path, options) {
  const response = await fetch(`${baseUrl}${path}`, options);
  const body = response.status === 204 ? null : await response.json();
  return { response, body };
}

test('returns the nine seeded products and paginates results', async () => {
  const { response, body } = await getJson('/api/productos?page=1&limit=4');

  assert.equal(response.status, 200);
  assert.equal(body.data.length, 4);
  assert.equal(body.pagination.total, 9);
  assert.equal(body.pagination.totalPages, 3);
  assert.equal(body.data[0].marca.nombre, 'OLAPLEX');
  assert.equal(body.data[0].precio, null);
});

test('combines search, category, brand filters and sorts by name', async () => {
  const params = new URLSearchParams({
    busqueda: 'olaplex',
    categoria: 'tratamientos',
    marca: 'OLAPLEX',
    orden: 'nombre_asc',
  });
  const { response, body } = await getJson(`/api/productos?${params}`);

  assert.equal(response.status, 200);
  assert.deepEqual(body.data.map(({ nombre }) => nombre), [
    'OLAPLEX - Intensive Bond Building Hair Treat',
    'OLAPLEX - No. 3 Plus Complete Repair',
  ]);
  assert.equal(body.pagination.total, 2);
});

test('sorts known prices while keeping unknown prices after them', async () => {
  const rows = database.prepare('SELECT id FROM productos ORDER BY id ASC LIMIT 2').all();
  database.prepare('UPDATE productos SET precio = ? WHERE id = ?').run(80, rows[0].id);
  database.prepare('UPDATE productos SET precio = ? WHERE id = ?').run(30, rows[1].id);

  const ascending = await getJson('/api/productos?orden=precio_asc');
  const descending = await getJson('/api/productos?orden=precio_desc');

  assert.equal(ascending.body.data[0].id, rows[1].id);
  assert.equal(ascending.body.data[1].id, rows[0].id);
  assert.equal(descending.body.data[0].id, rows[0].id);
  assert.equal(descending.body.data[1].id, rows[1].id);
  assert.ok(ascending.body.data.slice(2).every(({ precio }) => precio === null));
});

test('seeding is idempotent and keeps exactly nine catalog products', () => {
  const result = seedCatalog(database);
  const count = database.prepare('SELECT COUNT(*) AS count FROM productos').get().count;

  assert.equal(result.inserted, 0);
  assert.equal(result.total, 9);
  assert.equal(count, 9);
});

test('lists only populated categories and available brands', async () => {
  const categories = await getJson('/api/categorias');
  const brands = await getJson('/api/marcas');
  const categoryId = categories.body.data[0].id;
  const category = await getJson(`/api/categorias/${categoryId}`);
  const missingCategory = await getJson('/api/categorias/99999');

  assert.equal(categories.response.status, 200);
  assert.equal(categories.body.data.length, 5);
  assert.ok(categories.body.data.every(({ productos_count }) => productos_count > 0));
  assert.deepEqual(brands.body.data.map(({ nombre }) => nombre), ['OLAPLEX']);
  assert.equal(category.body.data.id, categoryId);
  assert.equal(missingCategory.response.status, 404);
});

test('publishes the OpenAPI specification', async () => {
  const { response, body } = await getJson('/api/openapi.json');

  assert.equal(response.status, 200);
  assert.equal(body.openapi, '3.1.0');
  assert.ok(body.paths['/productos/{id}'].delete.security);
  assert.equal(body.servers[0].url, '/api');
});

test('returns a product by ID and a consistent 404 error for missing products', async () => {
  const list = await getJson('/api/productos?limit=1');
  const product = await getJson(`/api/productos/${list.body.data[0].id}`);
  const missing = await getJson('/api/productos/99999');

  assert.equal(product.response.status, 200);
  assert.equal(product.body.data.id, list.body.data[0].id);
  assert.equal(missing.response.status, 404);
  assert.equal(missing.body.error.code, 'not_found');
});

test('protects product administration and distinguishes authenticated read-only users', async () => {
  const payload = { nombre: 'Producto de prueba' };
  const unauthorized = await getJson('/api/productos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const forbidden = await getJson('/api/productos', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.readOnlyToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  assert.equal(unauthorized.response.status, 401);
  assert.equal(forbidden.response.status, 403);
});

test('keeps administration disabled when no admin token is configured', async () => {
  const disabledServer = createServer({
    database,
    config: { ...config, adminToken: '', readOnlyToken: '' },
  });
  await new Promise((resolve) => disabledServer.listen(0, '127.0.0.1', resolve));
  const disabledUrl = `http://127.0.0.1:${disabledServer.address().port}`;
  const response = await fetch(`${disabledUrl}/api/productos/1`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${config.adminToken}` },
  });
  const body = await response.json();
  await new Promise((resolve, reject) => {
    disabledServer.close((error) => (error ? reject(error) : resolve()));
  });

  assert.equal(response.status, 503);
  assert.equal(body.error.code, 'admin_unavailable');
});

test('creates, updates, rejects duplicates, and soft-deletes products with admin token', async () => {
  const categoryId = database.prepare('SELECT id FROM categorias WHERE slug = ?').get('shampoos').id;
  const brandId = database.prepare('SELECT id FROM marcas WHERE nombre = ?').get('OLAPLEX').id;
  const firstProduct = (await getJson('/api/productos?limit=1')).body.data[0];
  const headers = {
    Authorization: `Bearer ${config.adminToken}`,
    'Content-Type': 'application/json',
  };
  const input = {
    nombre: 'OLAPLEX - Test Shampoo',
    marca_id: brandId,
    categoria_id: categoryId,
    imagen: firstProduct.imagen,
    precio: null,
    precio_transferencia: null,
    descripcion: null,
    presentacion: null,
  };

  const created = await getJson('/api/productos', {
    method: 'POST',
    headers,
    body: JSON.stringify(input),
  });
  const duplicate = await getJson('/api/productos', {
    method: 'POST',
    headers,
    body: JSON.stringify(input),
  });
  const updated = await getJson(`/api/productos/${created.body.data.id}`, {
    method: 'PUT',
    headers,
    body: JSON.stringify({ nombre: 'OLAPLEX - Updated Shampoo' }),
  });
  const deleted = await getJson(`/api/productos/${created.body.data.id}`, {
    method: 'DELETE',
    headers,
  });
  const afterDelete = await getJson(`/api/productos/${created.body.data.id}`);
  const row = database.prepare('SELECT activo FROM productos WHERE id = ?').get(created.body.data.id);

  assert.equal(created.response.status, 201);
  assert.equal(created.body.data.precio, null);
  assert.equal(duplicate.response.status, 409);
  assert.equal(updated.response.status, 200);
  assert.equal(updated.body.data.nombre, 'OLAPLEX - Updated Shampoo');
  assert.equal(deleted.response.status, 204);
  assert.equal(afterDelete.response.status, 404);
  assert.equal(row.activo, 0);
});

test('validates required fields and rejects external product images', async () => {
  const brandId = database.prepare('SELECT id FROM marcas WHERE nombre = ?').get('OLAPLEX').id;
  const categoryId = database.prepare('SELECT id FROM categorias WHERE slug = ?').get('shampoos').id;
  const headers = {
    Authorization: `Bearer ${config.adminToken}`,
    'Content-Type': 'application/json',
  };
  const missingName = await getJson('/api/productos', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      marca_id: brandId,
      categoria_id: categoryId,
      imagen: '/assets/images/example.webp',
    }),
  });
  const externalImage = await getJson('/api/productos', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      nombre: 'OLAPLEX - Invalid Image Test',
      marca_id: brandId,
      categoria_id: categoryId,
      imagen: 'https://example.com/product.webp',
    }),
  });
  const negativePrice = await getJson('/api/productos', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      nombre: 'OLAPLEX - Invalid Price Test',
      marca_id: brandId,
      categoria_id: categoryId,
      imagen: '/assets/images/OLAPLEX%20-%20Bond%20Smoother%20%236%20-%20100ml%20.webp',
      precio: -1,
    }),
  });

  assert.equal(missingName.response.status, 400);
  assert.equal(missingName.body.error.code, 'validation_error');
  assert.equal(externalImage.response.status, 400);
  assert.equal(negativePrice.response.status, 400);
});

test('enforces CORS for disallowed origins', async () => {
  const { response, body } = await getJson('/api/productos', {
    headers: { Origin: 'https://not-allowed.example' },
  });

  assert.equal(response.status, 403);
  assert.equal(body.error.code, 'forbidden');
});
