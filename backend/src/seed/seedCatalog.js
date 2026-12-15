const { CategoriesRepository } = require('../repositories/categoriesRepository');
const { BrandsRepository } = require('../repositories/brandsRepository');
const { ProductsRepository } = require('../repositories/productsRepository');
const { normalizeProductImage } = require('../utils/productImage');

const projectRoot = require('node:path').resolve(__dirname, '../../..');

function seedCatalog(database, catalog = require('../../../frontend/scripts/products-data.js')) {
  const categoriesRepository = new CategoriesRepository(database);
  const brandsRepository = new BrandsRepository(database);
  const productsRepository = new ProductsRepository(database);
  const imageBaseUrl = 'http://localhost/productos/';
  let inserted = 0;

  database.exec('BEGIN IMMEDIATE;');
  try {
    for (const [slug, name] of Object.entries(catalog.categories)) {
      categoriesRepository.ensure(name, slug);
    }

    const brand = brandsRepository.ensure('OLAPLEX');
    if (!brand) throw new Error('No se pudo inicializar la marca OLAPLEX.');

    for (const source of catalog.products) {
      if (source.marca !== brand.nombre) {
        throw new Error(`La marca de ${source.nombre} no está disponible en el catálogo inicial.`);
      }
      const category = categoriesRepository.findBySlug(source.categoria);
      if (!category) {
        throw new Error(`La categoría ${source.categoria} no está definida.`);
      }
      const imageUrl = new URL(source.imagen, imageBaseUrl);
      const image = normalizeProductImage(imageUrl.pathname, projectRoot);
      if (productsRepository.seed({
        nombre: source.nombre,
        marca_id: brand.id,
        categoria_id: category.id,
        imagen: image,
        presentacion: source.presentacion,
      })) {
        inserted += 1;
      }
    }
    database.exec('COMMIT;');
  } catch (error) {
    database.exec('ROLLBACK;');
    throw error;
  }

  return { inserted, total: catalog.products.length };
}

module.exports = { seedCatalog };
