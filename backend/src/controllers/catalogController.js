class CatalogController {
  constructor({ categoriesService, brandsService }) {
    this.categoriesService = categoriesService;
    this.brandsService = brandsService;
  }

  listCategories() {
    return { data: this.categoriesService.listPublished() };
  }

  getCategory(id) {
    return { data: this.categoriesService.getPublishedById(id) };
  }

  listBrands() {
    return { data: this.brandsService.listPublished() };
  }
}

module.exports = { CatalogController };
