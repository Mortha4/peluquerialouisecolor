# Backend del catálogo

API REST independiente para el catálogo de productos capilares de Louise Color's.

## Arquitectura

- **Tecnología:** Node.js 22.5 o superior, `node:http`, `node:sqlite` y `node:test`. No requiere paquetes npm externos.
- **Persistencia:** SQLite, con claves foráneas, índices y restricción de unicidad para evitar duplicar productos por marca.
- **Capas:** controladores HTTP, servicios/validación, repositorios SQL parametrizados, modelos y DTOs.
- **Inicialización:** el seed importa `frontend/scripts/products-data.js`, verifica que cada imagen local exista y utiliza inserciones idempotentes.
- **Imágenes:** no se copian al backend. La API guarda rutas hacia `frontend/assets/images/`.

SQLite está marcado experimental en Node.js 22; al usar `node:sqlite` el runtime puede mostrar su advertencia correspondiente.

## Configuración y ejecución

Desde la raíz del repositorio:

```sh
cp backend/.env.example backend/.env
```

Editá `backend/.env` antes de desplegar. Definí un `ADMIN_API_TOKEN` aleatorio y privado para habilitar escrituras; si queda vacío, POST/PUT/DELETE responden `503` y permanecen deshabilitados. No guardes ese token en el JavaScript público del frontend.

```sh
npm --prefix backend run seed
npm --prefix backend test
npm --prefix backend start
```

La base se crea en `backend/data/catalog.sqlite` por defecto. El seed también se ejecuta al iniciar el servidor; repetirlo no duplica productos. Para servir el frontend estático localmente, desde la raíz ejecutá `python3 -m http.server 8000` y configurá `FRONTEND_ORIGIN=http://localhost:8000`.

### Variables

| Variable | Uso | Valor predeterminado |
|---|---|---|
| `PORT` | Puerto HTTP | `3000` |
| `DATABASE_PATH` | Ruta del archivo SQLite | `./data/catalog.sqlite` |
| `FRONTEND_ORIGIN` | Origen exacto permitido por CORS | `http://localhost:8000` |
| `API_BASE_URL` | Origen público que se anuncia en OpenAPI | vacío, usa ruta relativa |
| `ADMIN_API_TOKEN` | Bearer token administrador requerido para cambios | vacío, escrituras deshabilitadas |
| `READ_ONLY_API_TOKEN` | Token autenticado sin permisos de escritura; opcional | vacío |

El frontend no tiene bundler ni acceso a variables de entorno del servidor. Por eso `frontend/scripts/products-api.js` lee el origen desde `<meta name="api-base-url">` en `productos/index.html` o desde `window.LouiseColorApiBaseUrl`, si el hosting lo inyecta. En `localhost` usa `http://localhost:3000` si no se configuró el metadato; en otros hosts vacío significa mismo origen. En despliegues con frontend y API en orígenes distintos, el proceso de despliegue debe inyectar la URL pública en ese metadato y establecer el mismo origen autorizado en `FRONTEND_ORIGIN`. `API_BASE_URL` configura el servidor/OpenAPI, no altera archivos estáticos del frontend.

## Datos iniciales

`npm --prefix backend run seed` crea las categorías de peluquería y la marca OLAPLEX, y carga los nueve productos de la fuente frontend. No se asignan precios, descripciones ni stock. Si faltase una imagen, el seed falla explícitamente sin crear productos parciales.

## Endpoints

### Catálogo público

- `GET /api/productos?page=1&limit=12`
- `GET /api/productos?busqueda=olaplex&categoria=tratamientos&marca=OLAPLEX`
- `GET /api/productos?orden=precio_asc` (también `precio_desc` o `nombre_asc`)
- `GET /api/productos/{id}`
- `GET /api/categorias`
- `GET /api/categorias/{id}`
- `GET /api/marcas`
- `GET /api/openapi.json`
- `GET /docs`

Los filtros se pueden combinar. Categorías y marcas solo aparecen si están activas y tienen productos publicados. La paginación incluye `pricedTotal`, cantidad de productos con precio dentro de los filtros aplicados, para mantener el control de orden por precio coherente.

Respuesta de ejemplo:

```json
{
  "data": [
    {
      "id": 1,
      "nombre": "OLAPLEX - Bond Smoother",
      "marca": { "id": 1, "nombre": "OLAPLEX" },
      "categoria": { "id": 1, "nombre": "Productos de styling", "slug": "styling" },
      "descripcion": null,
      "precio": null,
      "precio_transferencia": null,
      "imagen": "/frontend/assets/images/OLAPLEX%20-%20Bond%20Smoother%20%236%20-%20100ml%20.webp",
      "presentacion": "N.° 6 · 100 ml",
      "activo": true
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 9,
    "totalPages": 1,
    "pricedTotal": 0
  }
}
```

### Operaciones administrativas

- `POST /api/productos`
- `PUT /api/productos/{id}` (actualización parcial)
- `DELETE /api/productos/{id}` (desactivación lógica)

Enviar `Authorization: Bearer <ADMIN_API_TOKEN>` y un cuerpo JSON. Los nombres, referencias de marca/categoría, precios y rutas de imagen se validan. Las imágenes deben existir en `frontend/assets/images/`; no se aceptan URLs externas.

Ejemplo de creación:

```sh
curl -X POST http://localhost:3000/api/productos \
  -H 'Authorization: Bearer <ADMIN_API_TOKEN>' \
  -H 'Content-Type: application/json' \
  -d '{"nombre":"OLAPLEX - Producto","marca_id":1,"categoria_id":1,"imagen":"/assets/images/OLAPLEX%20-%20Bond%20Smoother%20%236%20-%20100ml%20.webp"}'
```

La operación de borrado conserva el registro y cambia `activo` a `false`. Las rutas públicas nunca devuelven productos inactivos.

## Errores

Los errores usan una forma uniforme:

```json
{
  "error": {
    "code": "validation_error",
    "message": "El precio debe ser un número no negativo o null.",
    "details": [{ "field": "precio", "message": "Ingresá un precio válido, sin valores negativos." }]
  }
}
```

Se usan estados HTTP `400`, `401`, `403`, `404`, `409`, `413`, `500` y `503` según el caso. Las respuestas de error internas no exponen trazas ni datos de conexión; el detalle técnico se conserva en los logs del servidor.

## Pruebas y especificación

```sh
npm --prefix backend test
```

La suite usa una base SQLite en memoria y verifica seed idempotente, filtros combinados, paginación, búsqueda, orden, detalle, validaciones, CRUD, autenticación, CORS y errores. La especificación OpenAPI está disponible en `/api/openapi.json`.
