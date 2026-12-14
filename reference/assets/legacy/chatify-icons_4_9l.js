/**
 * Hebra Chat — el sistema de íconos del widget.
 *
 * v1.9.77: vivía adentro de script.js, el bundle de 3.000 líneas. Se saca a su
 * propio archivo por dos razones:
 *
 *  1. La VISTA PREVIA del panel necesita los íconos pero NO puede cargar el
 *     bundle: ese habla con el servidor, abre sesiones y manda mensajes. Una
 *     vista previa no tiene que hacer nada de eso.
 *  2. Un sistema de íconos es una pieza con su propio trabajo. Mezclado con la
 *     lógica del chat no se puede reusar ni entender por separado.
 *
 * Se encola ANTES del bundle, así que `window.chatifyIco` ya existe cuando el
 * resto lo usa (lo llama en una docena de lugares).
 */

/**
 * v1.9.47: los íconos de la UI, en trazo.
 *
 * Lucide inline: sólo los que usamos, sin CDN ni fuente extra. Heredan
 * `currentColor`, así que toman el color del texto o del botón donde caen —el
 * emoji, en cambio, lo pinta el sistema operativo y nunca coincide con la marca
 * del negocio.
 *
 * @param {string} nombre  Nombre del ícono de Lucide.
 * @param {number} tam     Lado en px (default 18).
 * @returns {string} SVG listo para concatenar en un template.
 */
window.chatifyIco = function (nombre, tam) {
    var P = window.chatifyIco.paths || {};
    var d = P[nombre];
    if (!d) return '';
    var s = tam || 18;
    return '<svg class="chatify-ico chatify-ico--' + nombre + '" width="' + s + '" height="' + s + '"'
        + ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"'
        + ' stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'
        + d + '</svg>';
};
window.chatifyIco.paths = {
    'circle-check': '<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/>',
    'hourglass': '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
    'calendar-check': '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
    'calendar': '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    'triangle-alert': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    'paperclip': '<path d="M13.234 20.252 21 12.3"/><path d="m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486"/>',
    'lightbulb': '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',

    /* v2.0.9: los del PANEL. Trazos tomados del paquete oficial de Lucide
       (lucide-static 1.47.0), no escritos a mano: un path inventado se ve
       casi bien y es imposible de revisar de a uno. */
    'archive': '<rect width="20" height="5" x="2" y="3" rx="1" /><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" /><path d="M10 12h4" />',
    'badge-check': '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" /><path d="m16 9-5.5 5.5L8 12" />',
    'badge-question-mark': '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" x2="12.01" y1="17" y2="17" />',
    'book': '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />',
    'building': '<path d="M12 10h.01" /><path d="M12 14h.01" /><path d="M12 6h.01" /><path d="M16 10h.01" /><path d="M16 14h.01" /><path d="M16 6h.01" /><path d="M8 10h.01" /><path d="M8 14h.01" /><path d="M8 6h.01" /><path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" /><rect x="4" y="2" width="16" height="20" rx="2" />',
    'calendar-days': '<path d="M8 2v3" /><path d="M16 2v3" /><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M8 13h.01" /><path d="M12 13h.01" /><path d="M16 13h.01" /><path d="M8 17h.01" /><path d="M12 17h.01" /><path d="M16 17h.01" />',
    'calendar-plus': '<path d="M16 18h6" /><path d="M16 2v3" /><path d="M19 15v6" /><path d="M21 11.5V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h8.3" /><path d="M3 9h18" /><path d="M8 2v3" />',
    'chart-column': '<path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" />',
    'chevrons-down-up': '<path d="m7 20 5-5 5 5" /><path d="m7 4 5 5 5-5" />',
    'circle': '<circle cx="12" cy="12" r="10" />',
    'cloud-check': '<path d="m17 15-5.5 5.5L9 18" /><path d="M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327" />',
    'cloud-download': '<path d="M12 13v8l-4-4" /><path d="m12 21 4-4" /><path d="M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284" />',
    'code': '<path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" />',
    'coins': '<path d="M13.744 17.736a6 6 0 1 1-7.48-7.48" /><path d="M15 6h1v4" /><path d="m6.134 14.768.866-.5 2 3.464" /><circle cx="16" cy="8" r="6" />',
    'contact': '<path d="M16 2v2" /><path d="M7 21v-2a2 2 0 012-2h6a2 2 0 012 2v2" /><path d="M8 2v2" /><circle cx="12" cy="10" r="3" /><rect x="3" y="3" width="18" height="18" rx="2" />',
    'contact-round': '<path d="M16 2v2" /><path d="M17.915 21a6 6 0 10-12 0" /><path d="M8 2v2" /><circle cx="12" cy="11" r="4" /><rect x="3" y="3" width="18" height="18" rx="2" />',
    'contrast': '<circle cx="12" cy="12" r="10" /><path d="M12 18a6 6 0 0 0 0-12v12z" />',
    'cpu': '<path d="M12 20v2" /><path d="M12 2v2" /><path d="M17 20v2" /><path d="M17 2v2" /><path d="M2 12h2" /><path d="M2 17h2" /><path d="M2 7h2" /><path d="M20 12h2" /><path d="M20 17h2" /><path d="M20 7h2" /><path d="M7 20v2" /><path d="M7 2v2" /><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="8" y="8" width="8" height="8" rx="1" />',
    'database': '<ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5V19A9 3 0 0 0 21 19V5" /><path d="M3 12A9 3 0 0 0 21 12" />',
    'eye-off': '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" /><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /><path d="m2 2 20 20" />',
    'file-image': '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><circle cx="10" cy="12" r="2" /><path d="m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22" />',
    'file-spreadsheet': '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M8 13h2" /><path d="M14 13h2" /><path d="M8 17h2" /><path d="M14 17h2" />',
    'flask-conical': '<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" /><path d="M6.453 15h11.094" /><path d="M8.5 2h7" />',
    'gem': '<path d="M10.5 3 8 9l4 13 4-13-2.5-6" /><path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" /><path d="M2 9h20" />',
    'globe': '<circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" />',
    'grid-3x3': '<rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18" /><path d="M3 15h18" /><path d="M9 3v18" /><path d="M15 3v18" />',
    'heart-pulse': '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />',
    'image': '<rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />',
    'images': '<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" /><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" /><circle cx="13" cy="7" r="1" fill="currentColor" /><rect x="8" y="2" width="14" height="14" rx="2" />',
    'key-round': '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" /><circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />',
    'keyboard': '<path d="M10 8h.01" /><path d="M12 12h.01" /><path d="M14 8h.01" /><path d="M16 12h.01" /><path d="M18 8h.01" /><path d="M6 8h.01" /><path d="M7 16h10" /><path d="M8 12h.01" /><rect width="20" height="16" x="2" y="4" rx="2" />',
    'languages': '<path d="m5 8 6 6" /><path d="m4 14 6-6 2-3" /><path d="M2 5h12" /><path d="M7 2h1" /><path d="m22 22-5-10-5 10" /><path d="M14 18h6" />',
    'library': '<path d="m16 6 4 14" /><path d="M12 6v14" /><path d="M8 8v12" /><path d="M4 4v16" />',
    'life-buoy': '<circle cx="12" cy="12" r="10" /><path d="m4.93 4.93 4.24 4.24" /><path d="m14.83 9.17 4.24-4.24" /><path d="m14.83 14.83 4.24 4.24" /><path d="m9.17 14.83-4.24 4.24" /><circle cx="12" cy="12" r="4" />',
    'list-checks': '<path d="M13 5h8" /><path d="M13 12h8" /><path d="M13 19h8" /><path d="m3 17 2 2 4-4" /><path d="m3 7 2 2 4-4" />',
    'mail-check': '<path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /><path d="m16 19 2 2 4-4" />',
    'maximize-2': '<path d="M15 3h6v6" /><path d="m21 3-7 7" /><path d="m3 21 7-7" /><path d="M9 21H3v-6" />',
    'message-square-heart': '<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" /><path d="M7.5 9.5c0 .687.265 1.383.697 1.844l3.009 3.264a1.14 1.14 0 0 0 .407.314 1 1 0 0 0 .783-.004 1.14 1.14 0 0 0 .398-.31l3.008-3.264A2.77 2.77 0 0 0 16.5 9.5 2.5 2.5 0 0 0 12 8a2.5 2.5 0 0 0-4.5 1.5" />',
    'message-square-quote': '<path d="M14 14a2 2 0 0 0 2-2V8h-2" /><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" /><path d="M8 14a2 2 0 0 0 2-2V8H8" />',
    'moon-star': '<path d="M18 5h4" /><path d="M20 3v4" /><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />',
    'octagon-alert': '<path d="M12 16h.01" /><path d="M12 8v4" /><path d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z" />',
    'package': '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /><path d="M12 22V12" /><polyline points="3.29 7 12 12 20.71 7" /><path d="m7.5 4.27 9 5.15" />',
    'palette': '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" /><circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />',
    'panel-right': '<rect width="18" height="18" x="3" y="3" rx="2" /><path d="M15 3v18" />',
    'plug': '<path d="M12 22v-5" /><path d="M15 8V2" /><path d="M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z" /><path d="M9 8V2" />',
    'printer': '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" /><rect x="6" y="14" width="12" height="8" rx="1" />',
    'puzzle': '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />',
    'radio': '<path d="M16.247 7.761a6 6 0 0 1 0 8.478" /><path d="M19.075 4.933a10 10 0 0 1 0 14.134" /><path d="M4.925 19.067a10 10 0 0 1 0-14.134" /><path d="M7.753 16.239a6 6 0 0 1 0-8.478" /><circle cx="12" cy="12" r="2" />',
    'rocket': '<path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" /><path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />',
    'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" />',
    'rotate-cw': '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" />',
    'settings': '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /><circle cx="12" cy="12" r="3" />',
    'shield': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />',
    'shield-alert': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="M12 8v4" /><path d="M12 16h.01" />',
    'square-slash': '<rect width="18" height="18" x="3" y="3" rx="2" /><line x1="9" x2="15" y1="15" y2="9" />',
    'sticky-note': '<path d="M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" /><path d="M15 3v5a1 1 0 0 0 1 1h5" />',
    'swatch-book': '<path d="M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z" /><path d="M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7" /><path d="M 7 17h.01" /><path d="m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8" />',
    'tags': '<path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" /><path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" /><circle cx="10.5" cy="6.5" r=".5" fill="currentColor" />',
    'target': '<circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />',
    'terminal': '<path d="M12 19h8" /><path d="m4 17 6-6-6-6" />',
    'text': '<path d="M21 5H3" /><path d="M15 12H3" /><path d="M17 19H3" />',
    'thermometer': '<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />',
    'toggle-right': '<circle cx="15" cy="12" r="3" /><rect width="20" height="14" x="2" y="5" rx="7" />',
    'trending-up': '<path d="M16 7h6v6" /><path d="m22 7-8.5 8.5-5-5L2 17" />',
    'upload': '<path d="M12 3v12" /><path d="m17 8-5-5-5 5" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />',
    'user-check': '<path d="m16 11 2 2 4-4" /><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />',
    'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><path d="M16 3.128a4 4 0 0 1 0 7.744" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><circle cx="9" cy="7" r="4" />',
    'wand-sparkles': '<path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" /><path d="m14 7 3 3" /><path d="M5 6v4" /><path d="M19 14v4" /><path d="M10 2v2" /><path d="M7 8H3" /><path d="M21 16h-4" /><path d="M11 3H9" />',
    'wrench': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />',
    'zap': '<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" />',

    /* v2.1.0: los dos que faltaban del panel. */
    'circle-pause': '<circle cx="12" cy="12" r="10" /><line x1="10" x2="10" y1="15" y2="9" /><line x1="14" x2="14" y1="15" y2="9" />',
    'circle-alert': '<circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" />',
};

// ═══════════════════════════════════════════════════════════════════════════
//  v1.9.68: el resto de los trazos.
//
//  Son los mismos 24×24 de Lucide, sin relleno y con el trazo heredando
//  `currentColor`. Se agregan al mapa que ya existía en vez de armar otro:
//  un solo lugar donde vive un ícono del widget.
// ═══════════════════════════════════════════════════════════════════════════
(function () {
    var P = window.chatifyIco && window.chatifyIco.paths;
    if (!P) return;
    var nuevos = {
        'check': '<path d="M20 6 9 17l-5-5"/>',
        'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
        'circle-x': '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
        'circle-arrow-down': '<circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="m8 12 4 4 4-4"/>',
        'circle-arrow-up': '<circle cx="12" cy="12" r="10"/><path d="M12 16V8"/><path d="m16 12-4-4-4 4"/>',
        'circle-arrow-right': '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="m12 16 4-4-4-4"/>',
        'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
        'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
        'shopping-cart': '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
        'banknote': '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01"/><path d="M18 12h.01"/>',
        'message-circle-more': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M8 12h.01"/><path d="M12 12h.01"/><path d="M16 12h.01"/>',
        'message-circle-heart': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M15.8 9.2a2.5 2.5 0 0 0-3.5 0l-.3.4-.35-.3a2.42 2.42 0 1 0-3.2 3.6l3.6 3.5 3.6-3.5c1.2-1.2 1.1-2.7.15-3.7"/>',
        'message-square-text': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M7 9h10"/><path d="M7 13h6"/>',
        'history': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
        'cloud-upload': '<path d="M12 13v8"/><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="m8 17 4-4 4 4"/>',
        'credit-card': '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
        'download': '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
        'mail': '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
        'map-pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
        'thumbs-up': '<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88"/>',
        'thumbs-down': '<path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88"/>',
        'headset': '<path d="M21 14v-3a9 9 0 0 0-18 0v3"/><path d="M21 16a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h3z"/><path d="M3 16a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2H3z"/><path d="M21 16v2a4 4 0 0 1-4 4h-5"/>',
        'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
        'link': '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
        'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
        'mic': '<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>',
        'mic-off': '<path d="m2 2 20 20"/><path d="M12 19v3"/><path d="M15 9.34V5a3 3 0 0 0-5.68-1.33"/><path d="M16.95 16.95A7 7 0 0 1 5 12v-2"/><path d="M19 10v2a7 7 0 0 1-.11 1.23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/>',
        'pause': '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
        'wallet': '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
        'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
        'hand': '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
        'circle-question': '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
        'bot': '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
        'send': '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
        'sliders-horizontal': '<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',
        'audio-lines': '<path d="M2 10v3"/><path d="M6 6v11"/><path d="M10 3v18"/><path d="M14 8v7"/><path d="M18 5v13"/><path d="M22 10v3"/>',
        'sparkles': '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
        'tag': '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
        'phone': '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
        'ticket': '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/><path d="M13 5v2"/><path d="M13 11v2"/><path d="M13 17v2"/>',
        'trash-2': '<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
        'truck': '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
        'volume-2': '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
        'wifi-off': '<path d="m2 2 20 20"/><path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/>'
    };
    for (var k in nuevos) if (!P[k]) P[k] = nuevos[k];
})();

// ═══════════════════════════════════════════════════════════════════════════
//  v1.9.68: DE LA FUENTE AL TRAZO, SIN TOCAR 130 LUGARES
//
//  `<i class="bi bi-send">` no es un ícono: es una letra que la fuente de
//  Bootstrap Icons dibuja en un `::before`. Acá se la cambia por el SVG de
//  Lucide equivalente apenas aparece en el DOM, venga del PHP, del bundle o de
//  un mensaje que llegó por streaming.
//
//  Por qué así y no reescribiendo cada uno: hay 68 nombres en ~130 lugares, y
//  la mayoría vive dentro de strings que se arman en tiempo de ejecución
//  (`$btn.html('<i class="bi bi-hourglass-split"></i> …')`). Reescribirlos a
//  mano es la clase de tarea donde uno se come tres y los descubre en
//  producción. Esto es un solo punto, y además cubre el código que todavía no
//  escribimos.
//
//  El SVG mide 1em y conserva las clases del <i> original, así que todas las
//  reglas de CSS que dimensionaban con `font-size` o enganchaban por `.bi`
//  —incluida la animación de `.chatify-cancel-card__buscando .bi`— siguen
//  funcionando sin tocar una línea.
// ═══════════════════════════════════════════════════════════════════════════
window.chatifyIco.deBI = {
    'bi-arrow-down-circle': 'circle-arrow-down',
    'bi-arrow-up-circle': 'circle-arrow-up',
    'bi-arrow-right-circle': 'circle-arrow-right',
    'bi-arrow-right': 'arrow-right',
    'bi-arrow-repeat': 'refresh-cw',
    'bi-box-arrow-up-right': 'external-link',
    'bi-calendar-check': 'calendar-check',
    'bi-cart-check': 'shopping-cart',
    'bi-cart3': 'shopping-cart',
    'bi-cash-coin': 'banknote',
    'bi-chat-dots-fill': 'message-circle-more',
    'bi-chat-dots': 'message-circle-more',
    'bi-chat-heart-fill': 'message-circle-heart',
    'bi-chat-square-text-fill': 'message-square-text',
    'bi-check-lg': 'check',
    'bi-check2-circle': 'circle-check',
    'bi-check2': 'check',
    'bi-clock-history': 'history',
    'bi-clock': 'clock',
    'bi-cloud-upload': 'cloud-upload',
    'bi-credit-card-2-front-fill': 'credit-card',
    'bi-credit-card-2-front': 'credit-card',
    'bi-credit-card': 'credit-card',
    'bi-download': 'download',
    'bi-envelope-fill': 'mail',
    'bi-envelope': 'mail',
    'bi-exclamation-square': 'triangle-alert',
    'bi-exclamation-triangle-fill': 'triangle-alert',
    'bi-exclamation-triangle': 'triangle-alert',
    'bi-geo-alt-fill': 'map-pin',
    'bi-geo-alt': 'map-pin',
    'bi-hand-thumbs-down': 'thumbs-down',
    'bi-hand-thumbs-up': 'thumbs-up',
    'bi-headset': 'headset',
    'bi-hourglass-split': 'hourglass',
    'bi-info-circle-fill': 'info',
    'bi-info-circle': 'info',
    'bi-link-45deg': 'link',
    'bi-lock': 'lock',
    'bi-mic-mute-fill': 'mic-off',
    'bi-mic-mute': 'mic-off',
    'bi-mic-fill': 'mic',
    'bi-mic': 'mic',
    'bi-paperclip': 'paperclip',
    'bi-pause-fill': 'pause',
    // Lucide no tiene logos y no dibujamos marcas ajenas: el texto al lado ya
    // dice «PayPal» y «WhatsApp», que es lo que la persona lee.
    'bi-paypal': 'wallet',
    'bi-whatsapp': 'message-circle',
    'bi-person-raised-hand': 'hand',
    'bi-person-fill': 'user',
    'bi-person': 'user',
    'bi-question-circle-fill': 'circle-question',
    'bi-robot': 'bot',
    'bi-search': 'search',
    'bi-send-fill': 'send',
    'bi-send': 'send',
    'bi-shield-lock-fill': 'shield-check',
    'bi-sliders': 'sliders-horizontal',
    'bi-soundwave': 'audio-lines',
    'bi-stars': 'sparkles',
    'bi-tag-fill': 'tag',
    'bi-tag': 'tag',
    'bi-telephone-fill': 'phone',
    'bi-telephone': 'phone',
    'bi-ticket-perforated': 'ticket',
    'bi-trash3': 'trash-2',
    'bi-trash': 'trash-2',
    'bi-truck': 'truck',
    'bi-volume-up': 'volume-2',
    'bi-wifi-off': 'wifi-off',
    'bi-x-circle': 'circle-x',
    'bi-x': 'x',
    // v1.9.69: el ícono de cada acción rápida sale de una opción guardada, así
    // que puede ser cualquier nombre del set. Estos son los que aparecen en
    // instalaciones reales; los que no estén caen en el respaldo de abajo.
    'bi-grid': 'sliders-horizontal',
    'bi-grid-3x3-gap': 'sliders-horizontal',
    'bi-list-ul': 'sliders-horizontal',
    'bi-calendar4-week': 'calendar',
    'bi-calendar-event': 'calendar',
    'bi-calendar3': 'calendar',
    'bi-bag': 'shopping-cart',
    'bi-bag-heart': 'shopping-cart',
    'bi-basket': 'shopping-cart',
    'bi-shop': 'shopping-cart',
    'bi-gift': 'tag',
    'bi-house': 'map-pin',
    'bi-house-door': 'map-pin',
    'bi-pin-map': 'map-pin',
    'bi-map': 'map-pin',
    'bi-star': 'sparkles',
    'bi-star-fill': 'sparkles',
    'bi-heart': 'message-circle-heart',
    'bi-chat': 'message-circle',
    'bi-chat-left-text': 'message-square-text',
    'bi-envelope-at': 'mail',
    'bi-whatsapp-fill': 'message-circle',
    'bi-scissors': 'sparkles',
    'bi-brush': 'sparkles',
    'bi-eye': 'search',
    'bi-eye-fill': 'search',
    'bi-question-circle': 'circle-question',
    'bi-chevron-right': 'arrow-right',
    'bi-arrow-down': 'circle-arrow-down',

    /* v2.0.9: los que usa el PANEL. Hasta ahora el conversor sólo conocía los
       del widget, así que en wp-admin hacía falta la fuente de Bootstrap Icons. */
    'bi-archive': 'archive',
    'bi-arrow-clockwise': 'rotate-cw',
    'bi-arrow-counterclockwise': 'rotate-ccw',
    'bi-arrows-angle-expand': 'maximize-2',
    'bi-arrows-collapse': 'chevrons-down-up',
    'bi-bar-chart-fill': 'chart-column',
    'bi-book': 'book',
    'bi-box-seam': 'package',
    'bi-broadcast': 'radio',
    'bi-building': 'building',
    'bi-bullseye': 'target',
    'bi-calendar': 'calendar',
    'bi-calendar-check-fill': 'calendar-check',
    'bi-calendar-plus': 'calendar-plus',
    'bi-calendar-week': 'calendar-days',
    'bi-cart': 'shopping-cart',
    'bi-cart-fill': 'shopping-cart',
    'bi-cart-plus': 'shopping-cart',
    'bi-chat-quote': 'message-circle-heart',
    'bi-chat-square-heart': 'message-square-heart',
    'bi-chat-square-quote': 'message-square-quote',
    'bi-chat-square-text': 'message-square-text',
    'bi-check-circle-fill': 'circle-check',
    'bi-circle-fill': 'circle',
    'bi-circle-half': 'contrast',
    'bi-clock-fill': 'clock',
    'bi-cloud-arrow-down': 'cloud-download',
    'bi-cloud-arrow-up': 'cloud-upload',
    'bi-cloud-check': 'cloud-check',
    'bi-code-slash': 'code',
    'bi-coin': 'coins',
    'bi-collection': 'library',
    'bi-cpu': 'cpu',
    'bi-cpu-fill': 'cpu',
    'bi-database-check': 'database',
    'bi-envelope-check': 'mail-check',
    'bi-exclamation-octagon': 'octagon-alert',
    'bi-eye-slash': 'eye-off',
    'bi-file-earmark-image': 'file-image',
    'bi-file-earmark-spreadsheet': 'file-spreadsheet',
    'bi-file-earmark-text': 'file-text',
    'bi-flask': 'flask-conical',
    'bi-gear': 'settings',
    'bi-gear-fill': 'settings',
    'bi-gem': 'gem',
    'bi-globe': 'globe',
    'bi-graph-up-arrow': 'trending-up',
    'bi-grid-3x3': 'grid-3x3',
    'bi-heart-pulse': 'heart-pulse',
    'bi-hourglass': 'hourglass',
    'bi-image': 'image',
    'bi-images': 'images',
    'bi-key': 'key-round',
    'bi-key-fill': 'key-round',
    'bi-keyboard': 'keyboard',
    'bi-layout-sidebar-inset-reverse': 'panel-right',
    'bi-life-preserver': 'life-buoy',
    'bi-lightbulb': 'lightbulb',
    'bi-lightning-charge': 'zap',
    'bi-magic': 'wand-sparkles',
    'bi-moon-stars': 'moon-star',
    'bi-palette': 'palette',
    'bi-palette-fill': 'palette',
    'bi-palette2': 'swatch-book',
    'bi-patch-check': 'badge-check',
    'bi-patch-question': 'badge-question-mark',
    'bi-people': 'users',
    'bi-people-fill': 'users',
    'bi-person-badge': 'contact',
    'bi-person-check': 'user-check',
    'bi-person-lines-fill': 'contact-round',
    'bi-person-vcard': 'contact',
    'bi-plug-fill': 'plug',
    'bi-printer': 'printer',
    'bi-puzzle': 'puzzle',
    'bi-rocket-takeoff': 'rocket',
    'bi-shield-check': 'shield-check',
    'bi-shield-exclamation': 'shield-alert',
    'bi-shield-lock': 'shield',
    'bi-slash-square': 'square-slash',
    'bi-sticky': 'sticky-note',
    'bi-tags': 'tags',
    'bi-tags-fill': 'tags',
    'bi-terminal-fill': 'terminal',
    'bi-text-paragraph': 'text',
    'bi-thermometer-half': 'thermometer',
    'bi-toggle-on': 'toggle-right',
    'bi-toggles2': 'sliders-horizontal',
    'bi-tools': 'wrench',
    'bi-translate': 'languages',
    'bi-ui-checks': 'list-checks',
    'bi-upload': 'upload',
    'bi-x-circle-fill': 'circle-x',


    /* v2.1.0: `bi-pause-circle` y `bi-exclamation-circle-fill` no aparecían en
       el barrido de literales porque el nombre se arma concatenando:
         'bi bi-' + (active ? 'check-circle-fill' : 'pause-circle')
       Se encontraron mirando el panel ya cargado, no leyendo el código. */
    'bi-pause-circle': 'circle-pause',
    'bi-exclamation-circle-fill': 'circle-alert',
};

// v1.9.69: el respaldo por TIPO de acción. Desde que no cargamos la fuente, un
// nombre sin mapear no muestra el ícono viejo: no muestra nada. Un botón pelado
// es peor que un ícono aproximado.
window.chatifyIco.porTipo = {
    reserve: 'calendar-check',
    catalog: 'tag',
    location: 'map-pin',
    human: 'headset',
    phone: 'phone',
    whatsapp: 'message-circle'
};

(function () {
    var P = window.chatifyIco.paths, M = window.chatifyIco.deBI;
    var SVG_NS = 'http://www.w3.org/2000/svg';

    function convertir(el) {
        if (!el || el.dataset.chatifyIco === '1') return;
        var nombre = null, clases = [];
        for (var i = 0; i < el.classList.length; i++) {
            var c = el.classList[i];
            clases.push(c);
            if (!nombre && M[c]) nombre = M[c];
        }
        // v1.9.69: si el nombre no está en el mapa —pasa con los íconos que
        // vienen de una opción guardada— se mira qué HACE el botón. Un chip de
        // «Reservar» con un ícono raro sigue mostrando un calendario; sin esto
        // se quedaba pelado, porque la fuente ya no se carga.
        if (!nombre) {
            var btn = el.closest ? el.closest('[data-kind]') : null;
            var tipo = btn && btn.getAttribute('data-kind');
            if (tipo && window.chatifyIco.porTipo[tipo]) nombre = window.chatifyIco.porTipo[tipo];
            else if (btn) nombre = 'link';
        }
        if (!nombre || !P[nombre]) return;

        var svg = document.createElementNS(SVG_NS, 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor');
        svg.setAttribute('stroke-width', '2');
        svg.setAttribute('stroke-linecap', 'round');
        svg.setAttribute('stroke-linejoin', 'round');
        // 1em: la fuente se dimensionaba con `font-size` y hay reglas que
        // todavía lo hacen. Que el SVG mida lo mismo que una letra las respeta.
        svg.setAttribute('width', '1em');
        svg.setAttribute('height', '1em');
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('focusable', 'false');
        svg.setAttribute('class', clases.join(' ') + ' chatify-ico chatify-ico--' + nombre);
        svg.dataset.chatifyIco = '1';
        svg.innerHTML = P[nombre];
        if (el.getAttribute('style')) svg.setAttribute('style', el.getAttribute('style'));
        if (el.getAttribute('title')) svg.setAttribute('title', el.getAttribute('title'));
        el.parentNode && el.parentNode.replaceChild(svg, el);
    }

    // v1.9.69: DÓNDE PUEDE TOCAR.
    //
    // La primera versión barría desde document.body y convirtió íconos del
    // TEMA del sitio —el `bi-geo-alt` de la barra de navegación, el `bi-search`
    // del menú—. Un plugin de chat no cambia los íconos del sitio donde está
    // instalado, por lindo que quede el reemplazo. Estos son los únicos lugares
    // que son nuestros: el panel, el lanzador y los nodos propios que el bundle
    // cuelga del body (modales, carteles).
    // v1.9.70: el selector de la 1.9.69 tenía un agujero. `[class*="chatify-"]`
    // matchea por SUBCADENA, y el propio plugin le pone clases al body cuando
    // el chat se abre (`chatify-chat-open`, `chatify-fullscreen-active`): con
    // eso, «está adentro del widget» era verdadero para toda la página. No se
    // notaba porque el barrido inicial usa las raíces reales y el observador
    // mira nodos nuevos, pero cualquier cosa que el tema agregara después
    // entraba igual.
    //
    // Ahora se sube por los padres a mano, se corta ANTES del body, y se pide
    // que el id o alguna clase EMPIECE con `chatify-`. Sin subcadenas.
    function esNuestro(el) {
        // v2.0.9: DENTRO DE NUESTRO PROPIO PANEL, TODO ES NUESTRO.
        //
        // El rastreo de abajo existe porque en el sitio del cliente este archivo
        // convive con el tema, y en la v1.9.68 nos comimos los íconos del menú de
        // navegación de una peluquería. Ahí hay que ser estrictos.
        //
        // En wp-admin es al revés: la página entera la dibujamos nosotros, y
        // muchos íconos del panel cuelgan de un <h2> o un <td> sin ningún
        // ancestro con clase `chatify-`. Con la regla estricta no se convertiría
        // casi ninguno.
        //
        // Por eso el PHP declara una raíz sólo en las pantallas del plugin. Sin
        // esa raíz —o sea, en el frontend— el rastreo estricto sigue mandando.
        var raiz = window.CHATIFY_ICO_RAIZ;
        if (raiz) {
            try {
                // querySelectorAll y no querySelector: en el Escritorio la raíz son
                // NUESTRAS dos cajas, y con una sola los íconos de la otra quedaban
                // sin convertir.
                var conts = document.querySelectorAll(raiz);
                for (var c = 0; c < conts.length; c++) {
                    if (conts[c].contains(el)) return true;
                }
            } catch (e) { /* selector inválido: se sigue con el rastreo */ }
        }
        for (var p = el; p && p !== document.body && p.nodeType === 1; p = p.parentElement) {
            if (p.id === 'chat-container' || p.id === 'chat-bubble') return true;
            if (p.id && p.id.indexOf('chatify') === 0) return true;
            var cl = p.classList;
            if (cl) {
                for (var i = 0; i < cl.length; i++) {
                    if (cl[i].indexOf('chatify-') === 0) return true;
                }
            }
        }
        return false;
    }

    // v1.9.69: cualquier <i> con una clase `bi-*`. El template escribe los chips
    // SIN la clase `bi` (`<i class="bi-calendar-check">`), así que buscando
    // `i.bi` se los perdía. Ahora es seguro ampliar, porque el barrido ya no
    // sale del widget.
    var SELECTOR = 'i[class*="bi-"]';

    function barrer(raiz) {
        if (!raiz || raiz.nodeType !== 1) return;
        if (raiz.matches && raiz.matches(SELECTOR) && esNuestro(raiz)) convertir(raiz);
        var lista = raiz.querySelectorAll ? raiz.querySelectorAll(SELECTOR) : [];
        for (var i = 0; i < lista.length; i++) {
            if (esNuestro(lista[i])) convertir(lista[i]);
        }
    }
    window.chatifyLucide = barrer;

    function arrancar() {
        // Una sola pasada por el documento; `esNuestro` es quien decide. Antes
        // esto dependía de una lista de raíces que había que mantener al día, y
        // un nodo del plugin fuera de esa lista se quedaba sin ícono.
        barrer(document.body);

        // El bundle inyecta íconos todo el tiempo (tarjetas, botones que
        // cambian de estado, mensajes que llegan). Un observador es más barato
        // y más confiable que acordarse de llamar a esto en cada lugar. Mira
        // todo el body porque el panel se recrea, pero `esNuestro` decide.
        try {
            new MutationObserver(function (muts) {
                for (var i = 0; i < muts.length; i++) {
                    var n = muts[i].addedNodes;
                    for (var j = 0; j < n.length; j++) barrer(n[j]);
                }
            }).observe(document.body, { childList: true, subtree: true });
        } catch (e) {}
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', arrancar);
    } else {
        arrancar();
    }
})();
