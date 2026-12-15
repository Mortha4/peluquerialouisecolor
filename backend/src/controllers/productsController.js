class ProductsController {
  constructor(service) {
    this.service = service;
  }

  list(url) {
    return this.service.list({
      page: url.searchParams.get('page') ?? undefined,
      limit: url.searchParams.get('limit') ?? undefined,
      busqueda: url.searchParams.get('busqueda') ?? undefined,
      categoria: url.searchParams.get('categoria') ?? undefined,
      marca: url.searchParams.get('marca') ?? undefined,
      orden: url.searchParams.get('orden') ?? undefined,
    });
  }

  getById(id) {
    return { data: this.service.getById(id) };
  }

  create(body) {
    return { data: this.service.create(body) };
  }

  update(id, body) {
    return { data: this.service.update(id, body) };
  }

  deactivate(id) {
    this.service.deactivate(id);
  }
}

module.exports = { ProductsController };
