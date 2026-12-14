# LOUISE COLOR'S

Sitio estático para el salón, desarrollado con HTML, CSS y JavaScript sin framework ni dependencias de ejecución. Abrí `index.html` directamente o serví la carpeta raíz con cualquier servidor estático.

## Estructura

```text
.
├── index.html
├── README.md
├── frontend/
│   ├── assets/
│   │   ├── icons/       # favicon propio
│   │   ├── images/      # fotografías WebP usadas por la portada
│   │   └── logos/       # logotipo vectorial Louise Color's
│   ├── components/      # reservado para fragmentos reutilizables si crece el sitio
│   ├── pages/           # reservado para páginas adicionales
│   ├── scripts/main.js
│   └── styles/main.css
├── public/              # reservado para recursos servidos sin transformación
└── reference/
    ├── bucles-reference.html
    ├── captura-html-vacia.html
    └── assets/legacy/   # archivos fuente descargados, conservados para consulta
```

No se agregó backend, base de datos ni `.env`: el material analizado corresponde a una portada WordPress con WooCommerce/Bookly, pero el proyecto entregado no incluye servidor ni datos propios de Louise Color's. El formulario/sistema de turnos y cualquier persistencia requieren un servicio y credenciales del negocio.

## Referencia analizada

`reference/bucles-reference.html` conserva la página descargada. Sus estilos fuente están en `reference/assets/legacy/`; en particular, `style_002_4_9l.css` documenta las secciones Hero, Our Treatment, How it Works, Package, Call to Action, Artists, Statistics, Testimonials, Instagram y Footer, además del layout de navegación, estados hover y breakpoints. La portada actual de la referencia también contiene bloques custom de servicios, combos, reservas y reseñas. `main_002_4_9l.js` da cuenta del contador animado, tabs, carga progresiva de galería y carruseles Owl.

Louise reutiliza la secuencia visual de cabecera/hero, introducción editorial, mosaico de servicios, proceso, bloque destacado, reserva, galería y footer. Se mantuvieron fotografía a sangre, superposición de texto, acentos dorados, tarjetas con elevación y zoom, enlaces animados, transiciones, navegación móvil y comportamiento responsive. El CSS original queda archivado intacto para auditoría; el nuevo tema centraliza los colores y conserva los patrones visuales adaptados.

## Imágenes

Las imágenes originales se recibieron como WebP ya optimizados en varios tamaños. Se conservaron los originales sin eliminar variantes; las fotos seleccionadas se copiaron a `frontend/assets/images/` con nombres descriptivos. El resto permanece en `reference/assets/legacy/` para evitar romper recursos que pertenecen a la captura de referencia.

Las fotos siguen siendo imágenes de la referencia Bucles. Antes de publicar Louise Color's, reemplazalas por fotografías autorizadas del salón y de sus trabajos. El perfil de Instagram configurado es `@louisecolorspeluqueria`. Falta completar en `index.html` el WhatsApp y la dirección reales, además de conectar el mecanismo definitivo de turnos. El logotipo y el favicon son SVG propios provisionales para la marca. La paleta se tradujo a variables CSS desde los nombres de color indicados; no se pudo muestrear el archivo de imagen de referencia porque no llegó como recurso accesible en el proyecto.

## Tipografía

La interfaz usa Cormorant Garamond en titulares y encabezados, y Manrope para navegación, botones y lectura. Las familias y la escala responsive viven en `frontend/styles/main.css`; Google Fonts carga únicamente los pesos usados y se conservan fuentes de sistema como alternativa. Las palabras destacadas en cursiva cambian a dorado profundo en fondos claros y champagne en fondos oscuros para mantener contraste.

## Fondo dinámico del hero

El hero utiliza dos capas fijas y alterna `hero-color.webp` y `hero-color1.webp` con crossfade cada ocho segundos, zoom y deriva lentos. Ambos recursos se precargan y decodifican antes de iniciar el ciclo; la preferencia `prefers-reduced-motion` deja visible la primera imagen sin animación. Los puntos de encuadre móvil se ajustan por imagen en `frontend/styles/main.css`. El pedido hablaba de tres fotos pero solo identificó dos nombres y solo existen esos dos archivos; al agregar la tercera imagen, sumala como otra capa `.hero-image` para que el ciclo la incluya automáticamente.
