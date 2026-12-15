const { brandDto } = require('../dtos/catalog');

class BrandsService {
  constructor(repository) {
    this.repository = repository;
  }

  listPublished() {
    return this.repository.listPublished().map(brandDto);
  }
}

module.exports = { BrandsService };
