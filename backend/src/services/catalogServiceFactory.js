const { ProductsRepository } = require('../repositories/productsRepository');
const { CategoriesRepository } = require('../repositories/categoriesRepository');
const { BrandsRepository } = require('../repositories/brandsRepository');
const { ProductsService } = require('./productsService');
const { CategoriesService } = require('./categoriesService');
const { BrandsService } = require('./brandsService');

function createCatalogServices(database, projectRoot) {
  const productsRepository = new ProductsRepository(database);
  const categoriesRepository = new CategoriesRepository(database);
  const brandsRepository = new BrandsRepository(database);

  return {
    products: new ProductsService({ productsRepository, projectRoot }),
    categories: new CategoriesService(categoriesRepository),
    brands: new BrandsService(brandsRepository),
  };
}

module.exports = { createCatalogServices };
