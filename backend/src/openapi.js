const openApiDocument = {
  openapi: '3.1.0',
  info: {
    title: "Louise Color's Product Catalog API",
    version: '1.0.0',
    description: 'API pública de consulta y API administrativa protegida para el catálogo capilar.',
  },
  servers: [{ url: '/api' }],
  tags: [
    { name: 'Productos' },
    { name: 'Categorías' },
    { name: 'Marcas' },
  ],
  components: {
    securitySchemes: {
      AdminBearer: {
        type: 'http',
        scheme: 'bearer',
        description: 'Token configurado mediante ADMIN_API_TOKEN. Nunca se incluye en el frontend público.',
      },
    },
    schemas: {
      Error: {
        type: 'object',
        required: ['error'],
        properties: {
          error: {
            type: 'object',
            required: ['code', 'message'],
            properties: {
              code: { type: 'string' },
              message: { type: 'string' },
              details: { type: 'array', items: { type: 'object' } },
            },
          },
        },
      },
      ProductInput: {
        type: 'object',
        required: ['nombre', 'marca_id', 'categoria_id', 'imagen'],
        properties: {
          nombre: { type: 'string', maxLength: 180 },
          marca_id: { type: 'integer', minimum: 1 },
          categoria_id: { type: 'integer', minimum: 1 },
          descripcion: { type: ['string', 'null'] },
          precio: { type: ['number', 'null'], minimum: 0 },
          precio_transferencia: { type: ['number', 'null'], minimum: 0 },
          imagen: { type: 'string', description: 'Ruta local de una imagen existente en frontend/assets/images/.' },
          presentacion: { type: ['string', 'null'] },
          activo: { type: 'boolean', default: true },
        },
      },
      Product: {
        allOf: [
          { $ref: '#/components/schemas/ProductInput' },
          {
            type: 'object',
            required: ['id', 'marca', 'categoria', 'fecha_creacion', 'fecha_actualizacion'],
            properties: {
              id: { type: 'integer' },
              marca: { $ref: '#/components/schemas/RelatedEntity' },
              categoria: { $ref: '#/components/schemas/Category' },
              fecha_creacion: { type: 'string', format: 'date-time' },
              fecha_actualizacion: { type: 'string', format: 'date-time' },
            },
          },
        ],
      },
      ProductPage: {
        type: 'object',
        required: ['data', 'pagination'],
        properties: {
          data: { type: 'array', items: { $ref: '#/components/schemas/Product' } },
          pagination: {
            type: 'object',
            required: ['page', 'limit', 'total', 'totalPages', 'pricedTotal'],
            properties: {
              page: { type: 'integer' },
              limit: { type: 'integer' },
              total: { type: 'integer' },
              totalPages: { type: 'integer' },
              pricedTotal: { type: 'integer', description: 'Total de productos con precio dentro de los filtros aplicados.' },
            },
          },
        },
      },
      RelatedEntity: {
        type: 'object',
        required: ['id', 'nombre'],
        properties: {
          id: { type: 'integer' },
          nombre: { type: 'string' },
        },
      },
      Category: {
        allOf: [
          { $ref: '#/components/schemas/RelatedEntity' },
          {
            type: 'object',
            properties: {
              slug: { type: 'string' },
              descripcion: { type: ['string', 'null'] },
              activo: { type: 'boolean' },
              productos_count: { type: 'integer' },
            },
          },
        ],
      },
      Brand: {
        allOf: [
          { $ref: '#/components/schemas/RelatedEntity' },
          {
            type: 'object',
            properties: {
              descripcion: { type: ['string', 'null'] },
              activo: { type: 'boolean' },
            },
          },
        ],
      },
    },
  },
  paths: {
    '/productos': {
      get: {
        tags: ['Productos'],
        summary: 'Lista productos activos con paginación y filtros.',
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 12 } },
          { name: 'busqueda', in: 'query', schema: { type: 'string' } },
          { name: 'categoria', in: 'query', schema: { type: 'string', description: 'Slug o nombre de categoría.' } },
          { name: 'marca', in: 'query', schema: { type: 'string' } },
          { name: 'orden', in: 'query', schema: { type: 'string', enum: ['precio_asc', 'precio_desc', 'nombre_asc'] } },
        ],
        responses: {
          200: {
            description: 'Página del catálogo.',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/ProductPage' } } },
          },
          400: { description: 'Parámetros inválidos.', content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } } },
        },
      },
      post: {
        tags: ['Productos'],
        summary: 'Crea un producto.',
        security: [{ AdminBearer: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ProductInput' } } },
        },
        responses: {
          201: { description: 'Producto creado.' },
          400: { description: 'Datos inválidos.' },
          401: { description: 'Token ausente o inválido.' },
          403: { description: 'Token autenticado sin permisos de administración.' },
          409: { description: 'Ya existe un producto con ese nombre y marca.' },
        },
      },
    },
    '/productos/{id}': {
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
      get: {
        tags: ['Productos'],
        summary: 'Obtiene un producto activo por ID.',
        responses: {
          200: { description: 'Producto solicitado.' },
          404: { description: 'Producto inexistente.' },
        },
      },
      put: {
        tags: ['Productos'],
        summary: 'Actualiza los campos enviados de un producto.',
        security: [{ AdminBearer: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                additionalProperties: false,
                properties: {
                  nombre: { type: 'string', maxLength: 180 },
                  marca_id: { type: 'integer', minimum: 1 },
                  categoria_id: { type: 'integer', minimum: 1 },
                  descripcion: { type: ['string', 'null'] },
                  precio: { type: ['number', 'null'], minimum: 0 },
                  precio_transferencia: { type: ['number', 'null'], minimum: 0 },
                  imagen: { type: 'string' },
                  presentacion: { type: ['string', 'null'] },
                  activo: { type: 'boolean' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Producto actualizado.' },
          400: { description: 'Datos inválidos.' },
          401: { description: 'Token ausente o inválido.' },
          403: { description: 'Token autenticado sin permisos de administración.' },
          404: { description: 'Producto inexistente.' },
          409: { description: 'Conflicto de unicidad.' },
        },
      },
      delete: {
        tags: ['Productos'],
        summary: 'Desactiva un producto sin eliminarlo.',
        security: [{ AdminBearer: [] }],
        responses: {
          204: { description: 'Producto desactivado.' },
          401: { description: 'Token ausente o inválido.' },
          403: { description: 'Token autenticado sin permisos de administración.' },
          404: { description: 'Producto inexistente.' },
        },
      },
    },
    '/categorias': {
      get: {
        tags: ['Categorías'],
        summary: 'Lista categorías activas con productos publicados.',
        responses: { 200: { description: 'Categorías disponibles.' } },
      },
    },
    '/categorias/{id}': {
      get: {
        tags: ['Categorías'],
        summary: 'Obtiene una categoría activa por ID.',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
        responses: { 200: { description: 'Categoría solicitada.' }, 404: { description: 'Categoría inexistente.' } },
      },
    },
    '/marcas': {
      get: {
        tags: ['Marcas'],
        summary: 'Lista marcas activas con productos publicados.',
        responses: { 200: { description: 'Marcas disponibles.' } },
      },
    },
  },
};

module.exports = { openApiDocument };
