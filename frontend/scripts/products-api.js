(() => {
  const configuredBase = document.querySelector('meta[name="api-base-url"]')?.content
    || window.LouiseColorApiBaseUrl
    || '';
  const isLocalHost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
  const apiBase = configuredBase.trim().replace(/\/+$/, '')
    || (isLocalHost ? 'http://localhost:3000' : '');
  const productsEndpoint = `${apiBase}/api/productos`;
  const categoriesEndpoint = `${apiBase}/api/categorias`;
  const brandsEndpoint = `${apiBase}/api/marcas`;

  class ApiRequestError extends Error {
    constructor(message, status, code) {
      super(message);
      this.name = 'ApiRequestError';
      this.status = status;
      this.code = code;
    }
  }

  async function requestJson(path, options = {}) {
    let response;
    try {
      response = await fetch(path, {
        ...options,
        headers: {
          Accept: 'application/json',
          ...(options.body ? { 'Content-Type': 'application/json' } : {}),
          ...options.headers,
        },
      });
    } catch (error) {
      if (error instanceof TypeError) {
        throw new ApiRequestError('No se pudo conectar con la API del catálogo. Verificá que el backend esté disponible.', 0, 'connection_error');
      }
      throw error;
    }

    if (!response.ok) {
      let payload;
      try {
        payload = await response.json();
      } catch {
        throw new ApiRequestError(`Error al consultar el catálogo (${response.status}).`, response.status);
      }
      throw new ApiRequestError(
        payload?.error?.message || `Error al consultar el catálogo (${response.status}).`,
        response.status,
        payload?.error?.code,
      );
    }

    if (response.status === 204) return null;
    try {
      return await response.json();
    } catch {
      throw new ApiRequestError('La API devolvió una respuesta JSON inválida.', response.status);
    }
  }

  function toProduct(product) {
    return {
      id: String(product.id),
      slug: String(product.id),
      nombre: product.nombre,
      marca: product.marca.nombre,
      categoria: product.categoria.slug,
      categoriaNombre: product.categoria.nombre,
      imagen: product.imagen,
      precio: product.precio === null ? null : Number(product.precio),
      precio_transferencia: product.precio_transferencia === null
        ? null
        : Number(product.precio_transferencia),
      descripcion: product.descripcion,
      presentacion: product.presentacion,
      stock: null,
    };
  }

  function listProducts({ categoria, marca, orden, busqueda, page = 1, limit = 12 } = {}) {
    const params = new URLSearchParams();
    if (categoria) params.set('categoria', categoria);
    if (marca) params.set('marca', marca);
    if (orden) params.set('orden', orden);
    if (busqueda) params.set('busqueda', busqueda);
    params.set('page', String(page));
    params.set('limit', String(limit));
    const query = params.toString();
    return requestJson(`${productsEndpoint}?${query}`).then((result) => ({
      data: result.data.map(toProduct),
      pagination: result.pagination,
    }));
  }

  function getProductById(id) {
    if ((typeof id !== 'string' && typeof id !== 'number') || String(id).trim() === '') {
      throw new TypeError('Se requiere el identificador real del producto.');
    }

    return requestJson(`${productsEndpoint}/${encodeURIComponent(id)}`)
      .then((result) => toProduct(result.data));
  }

  function listCategories() {
    return requestJson(categoriesEndpoint).then((result) => result.data);
  }

  function listBrands() {
    return requestJson(brandsEndpoint).then((result) => result.data);
  }

  function adminRequest(path, method, payload, token) {
    if (typeof token !== 'string' || token.trim() === '') {
      throw new TypeError('Se requiere un token de administración.');
    }
    return requestJson(path, {
      method,
      headers: { Authorization: `Bearer ${token}` },
      ...(payload === undefined ? {} : { body: JSON.stringify(payload) }),
    });
  }

  window.LouiseColorProductsApi = Object.freeze({
    listProducts,
    getProductById,
    listCategories,
    listBrands,
    createProduct: (payload, token) => adminRequest(productsEndpoint, 'POST', payload, token)
      .then((result) => toProduct(result.data)),
    updateProduct: (id, payload, token) => adminRequest(
      `${productsEndpoint}/${encodeURIComponent(id)}`,
      'PUT',
      payload,
      token,
    ).then((result) => toProduct(result.data)),
    deactivateProduct: (id, token) => adminRequest(
      `${productsEndpoint}/${encodeURIComponent(id)}`,
      'DELETE',
      undefined,
      token,
    ),
  });
})();
