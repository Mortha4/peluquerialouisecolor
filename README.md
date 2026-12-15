# LOUISE COLOR'S

Sitio para el salón con frontend estático en HTML, CSS y JavaScript, más una API independiente para el catálogo. La portada no requiere framework; el backend usa Node.js y SQLite nativo.

## Estructura

```text
.
├── index.html
├── README.md
├── frontend/
│   ├── assets/
│   │   ├── icons/       # favicon propio
│   │   ├── images/      # fotografías y productos WebP
│   │   └── logos/       # variantes del monograma Louise Color's
│   ├── components/      # reservado para fragmentos reutilizables si crece el sitio
│   ├── pages/           # reservado para páginas adicionales
│   ├── scripts/         # landing, catálogo, datos locales y adaptador REST
│   └── styles/          # estilos compartidos y del catálogo
├── productos/
│   └── index.html       # catálogo accesible en /productos/
├── backend/
│   ├── src/             # API HTTP, servicios, repositorios, esquema y seed
│   ├── test/            # pruebas de integración con node:test
│   └── README.md        # configuración y contrato del backend
├── public/              # reservado para recursos servidos sin transformación
└── reference/
    ├── bucles-reference.html
    ├── captura-html-vacia.html
    └── assets/legacy/   # archivos fuente descargados, conservados para consulta
```

El catálogo cuenta con un backend y base de datos propios. La portada WordPress de referencia no aporta integración con datos del salón; turnos y cualquier persistencia ajena al catálogo siguen requiriendo un servicio y credenciales del negocio.

## Referencia analizada

`reference/bucles-reference.html` conserva la página descargada. Sus estilos fuente están en `reference/assets/legacy/`; en particular, `style_002_4_9l.css` documenta las secciones Hero, Our Treatment, How it Works, Package, Call to Action, Artists, Statistics, Testimonials, Instagram y Footer, además del layout de navegación, estados hover y breakpoints. La portada actual de la referencia también contiene bloques custom de servicios, combos, reservas y reseñas. `main_002_4_9l.js` da cuenta del contador animado, tabs, carga progresiva de galería y carruseles Owl.

Louise reutiliza la secuencia visual de cabecera/hero, introducción editorial, mosaico de servicios, proceso, bloque destacado, reserva, galería y footer. Se mantuvieron fotografía a sangre, superposición de texto, acentos rosa empolvado, enlaces animados, transiciones, navegación móvil y comportamiento responsive. Las tarjetas de servicios tienen inclinación 3D y reflejo que siguen el puntero, implementados en CSS y JavaScript nativos para conservar el sitio estático sin incorporar React ni dependencias. El CSS original queda archivado intacto para auditoría; el nuevo tema centraliza los colores y conserva los patrones visuales adaptados.

## Catálogo de productos

La página estática `productos/index.html` se sirve en `/productos/`; la landing enlaza a esa ruta y la página del catálogo vuelve a la portada. El catálogo consulta el backend para listar, buscar, filtrar, ordenar, paginar y abrir detalles. El seed toma los nueve productos de `frontend/scripts/products-data.js` y utiliza únicamente sus imágenes locales. Precios y descripciones permanecen nulos; no se muestran campos inexistentes.

La URL base de la API se configura en el metadato `api-base-url` de `productos/index.html`; en `localhost` el frontend usa por defecto `http://localhost:3000`, y en otros hosts usa el mismo origen si el metadato está vacío. Los dos nombres de archivo para N°4C y N°9 están guardados literalmente con `&#176;` en lugar del carácter `°`; el seed y el catálogo los referencian tal como existen, sin renombrarlos. Consultá [backend/README.md](./backend/README.md) para ejecutar la API, configurar CORS y revisar sus rutas.

## Imágenes

Las imágenes originales se recibieron como WebP ya optimizados en varios tamaños. Se conservaron los originales sin eliminar variantes; las fotos seleccionadas se copiaron a `frontend/assets/images/` con nombres descriptivos. El resto permanece en `reference/assets/legacy/` para evitar romper recursos que pertenecen a la captura de referencia.

Las fotos siguen siendo imágenes de la referencia Bucles. Antes de publicar Louise Color's, reemplazalas por fotografías autorizadas del salón y de sus trabajos. El perfil de Instagram configurado es `@louisecolorspeluqueria`. Falta completar en `index.html` el WhatsApp y la dirección reales, además de conectar el mecanismo definitivo de turnos. El monograma proporcionado tiene variantes transparentes claras y oscuras para integrarse a fondos distintos, y un favicon con el tono carbón del sitio. La paleta ahora combina carbón, rosa empolvado y crema para armonizar con el monograma.

## Tipografía

La interfaz usa Cormorant Garamond en titulares y encabezados, y Manrope para navegación, botones y lectura. Las familias y la escala responsive viven en `frontend/styles/main.css`; Google Fonts carga únicamente los pesos usados y se conservan fuentes de sistema como alternativa. Las palabras destacadas en cursiva usan rosa profundo en fondos claros y rosa pálido en fondos oscuros para mantener contraste.

## Fondo dinámico del hero

El hero utiliza dos capas fijas y alterna `hero-color.webp` y `hero-color1.webp` con crossfade cada ocho segundos, zoom y deriva lentos. Ambos recursos se precargan y decodifican antes de iniciar el ciclo; la preferencia `prefers-reduced-motion` deja visible la primera imagen sin animación. Los puntos de encuadre móvil se ajustan por imagen en `frontend/styles/main.css`. El pedido hablaba de tres fotos pero solo identificó dos nombres y solo existen esos dos archivos; al agregar la tercera imagen, sumala como otra capa `.hero-image` para que el ciclo la incluya automáticamente.
