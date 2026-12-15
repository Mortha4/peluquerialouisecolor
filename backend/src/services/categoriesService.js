const { ApiError } = require('../exceptions/apiError');
const { categoryDto } = require('../dtos/catalog');

class CategoriesService {
  constructor(repository) {
    this.repository = repository;
  }

  listPublished() {
    return this.repository.listPublished().map(categoryDto);
  }

  getPublishedById(idValue) {
    const id = this.parseId(idValue);
    const category = this.repository.findPublishedById(id);
    if (!category) throw ApiError.notFound('La categoría solicitada no existe.');
    return categoryDto(category);
  }

  parseId(value) {
    if (!/^[1-9]\d*$/.test(String(value)) || !Number.isSafeInteger(Number(value))) {
      throw ApiError.badRequest('El identificador de categoría debe ser un entero positivo.');
    }
    return Number(value);
  }
}

module.exports = { CategoriesService };
