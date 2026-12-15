(() => {
  const categories = Object.freeze({
    shampoos: 'Shampoos',
    acondicionadores: 'Acondicionadores',
    tratamientos: 'Tratamientos capilares',
    serums: 'Sérums',
    styling: 'Productos de styling',
  });

  const imagePath = (filename) => `../frontend/assets/images/${encodeURIComponent(filename)}`;
  const product = (slug, name, category, filename, presentation = null) => ({
    slug,
    nombre: name,
    marca: 'OLAPLEX',
    categoria: category,
    imagen: imagePath(filename),
    precio: null,
    descripcion: null,
    presentacion: presentation,
    stock: null,
  });

  const products = Object.freeze([
    product('olaplex-bond-smoother', 'OLAPLEX - Bond Smoother', 'styling', 'OLAPLEX - Bond Smoother #6 - 100ml .webp', 'N.° 6 · 100 ml'),
    product('olaplex-intensive-bond-building-hair-treat', 'OLAPLEX - Intensive Bond Building Hair Treat', 'tratamientos', 'OLAPLEX - Intensive Bond Building Hair Treat #0.webp'),
    product('olaplex-lashbond-building-serum', 'OLAPLEX - Lashbond Building Serum', 'serums', 'OLAPLEX - Lashbond Building Serum 4,5ml.webp', '4,5 ml'),
    product('olaplex-n4c-bond-maintenance', 'OLAPLEX - N°4C Bond Maintenance', 'shampoos', 'OLAPLEX - N&#176;4C BOND MAINTENANCE.webp'),
    product('olaplex-n9-bond-protector-nourishing', 'OLAPLEX - N°9 Bond Protector Nourishing', 'serums', 'OLAPLEX - N&#176;9 Bond protector nourishing .webp'),
    product('olaplex-no-4-shampoo', 'OLAPLEX - No. 4 Shampoo', 'shampoos', 'OLAPLEX - No. 4 Shampoo 250 ml - Bond .webp', '250 ml'),
    product('olaplex-no-5-conditioner', 'OLAPLEX - No. 5 Conditioner', 'acondicionadores', 'OLAPLEX - No. 5 Conditioner 250 ml - Bond .webp', '250 ml'),
    product('olaplex-no-3-plus-complete-repair', 'OLAPLEX - No. 3 Plus Complete Repair', 'tratamientos', 'OLAPLEX - NO. 3 PLUS COMPLETE REPAIR .webp'),
    product('olaplex-volumizing-blow-dry-mist', 'OLAPLEX - Volumizing Blow Dry Mist', 'styling', 'OLAPLEX - Volumizing Blow Dry Mist (150ml).webp', '150 ml'),
  ]);

  const catalog = Object.freeze({ categories, products });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = catalog;
  }
  if (typeof window !== 'undefined') {
    window.LouiseColorProductCatalog = catalog;
  }
})();
