(() => {
  const api = window.LouiseColorProductsApi;
  const searchInput = document.querySelector('#product-search');
  const categoryFilter = document.querySelector('#category-filter');
  const brandFilter = document.querySelector('#brand-filter');
  const sortSelect = document.querySelector('#product-sort');
  const priceHelp = document.querySelector('#price-help');
  const productCount = document.querySelector('#product-count');
  const productView = document.querySelector('#product-view');
  const pagination = document.querySelector('#product-pagination');
  const pageSize = 12;

  let currentPage = 1;
  let renderSequence = 0;
  let searchTimer;

  function element(tagName, className, text) {
    const node = document.createElement(tagName);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function showMessage(message, { retry, linkToCatalog = false } = {}) {
    const container = element('div', 'catalog-message');
    container.append(element('p', 'catalog-empty', message));
    if (retry) {
      const button = element('button', 'catalog-retry', 'Reintentar');
      button.type = 'button';
      button.addEventListener('click', retry, { once: true });
      container.append(button);
    }
    if (linkToCatalog) {
      const link = element('a', 'product-back-link', 'Volver al catálogo');
      link.href = './';
      container.append(link);
    }
    productView.replaceChildren(container);
  }

  function priceText(product) {
    if (!Number.isFinite(product.precio)) return null;
    return new Intl.NumberFormat('es-AR', { maximumFractionDigits: 2 }).format(product.precio);
  }

  function renderProductCard(product) {
    const link = element('a', 'product-card');
    link.href = `?producto=${encodeURIComponent(product.id)}`;
    link.setAttribute('aria-label', `Ver detalle de ${product.nombre}`);

    const imageFrame = element('span', 'product-image-frame');
    const image = element('img');
    image.src = product.imagen;
    image.alt = product.nombre;
    image.loading = 'lazy';
    image.decoding = 'async';
    imageFrame.append(image);

    const content = element('span', 'product-card-content');
    content.append(element('span', 'product-brand', product.marca));
    content.append(element('span', 'product-name', product.nombre));
    content.append(element('span', 'product-category', product.categoriaNombre));
    if (product.presentacion) {
      content.append(element('span', 'product-presentation', product.presentacion));
    }
    const formattedPrice = priceText(product);
    if (formattedPrice !== null) {
      content.append(element('span', 'product-price', formattedPrice));
    }

    link.append(imageFrame, content);
    return link;
  }

  function renderPagination(page, totalPages) {
    pagination.replaceChildren();
    pagination.hidden = totalPages <= 1;
    if (totalPages <= 1) return;

    const previous = element('button', 'catalog-page-button', 'Anterior');
    previous.type = 'button';
    previous.disabled = page <= 1;
    previous.addEventListener('click', () => {
      currentPage = page - 1;
      renderCatalog();
    });

    const next = element('button', 'catalog-page-button', 'Siguiente');
    next.type = 'button';
    next.disabled = page >= totalPages;
    next.addEventListener('click', () => {
      currentPage = page + 1;
      renderCatalog();
    });

    pagination.append(
      previous,
      element('span', 'catalog-page-status', `Página ${page} de ${totalPages}`),
      next,
    );
  }

  async function renderCatalog() {
    const sequence = ++renderSequence;
    productView.setAttribute('aria-busy', 'true');
    showMessage('Cargando productos…');
    try {
      const result = await api.listProducts({
        busqueda: searchInput.value.trim(),
        categoria: categoryFilter.value,
        marca: brandFilter.value,
        orden: sortSelect.value,
        page: currentPage,
        limit: pageSize,
      });
      if (sequence !== renderSequence) return;

      const { data, pagination: pageInfo } = result;
      const containsPrices = pageInfo.pricedTotal > 0;
      const priceOptions = [...sortSelect.options].filter(({ value }) => value.startsWith('precio_'));
      priceOptions.forEach((option) => {
        option.disabled = !containsPrices;
      });
      priceHelp.hidden = containsPrices;
      if (!containsPrices && sortSelect.value.startsWith('precio_')) {
        sortSelect.value = '';
      }

      productCount.textContent = `${pageInfo.total} ${pageInfo.total === 1 ? 'producto' : 'productos'}`;
      if (data.length === 0) {
        showMessage('No encontramos productos con esos filtros.');
        renderPagination(pageInfo.page, pageInfo.totalPages);
        return;
      }

      const grid = element('div', 'products-grid');
      data.forEach((product) => grid.append(renderProductCard(product)));
      productView.replaceChildren(grid);
      renderPagination(pageInfo.page, pageInfo.totalPages);
    } catch (error) {
      if (sequence !== renderSequence) return;
      showMessage(
        error.message || 'No pudimos conectar con el catálogo.',
        { retry: renderCatalog },
      );
      productCount.textContent = '';
      pagination.hidden = true;
    } finally {
      if (sequence === renderSequence) productView.removeAttribute('aria-busy');
    }
  }

  function appendOptionalDetail(container, label, value, className) {
    if (value === null || value === undefined || value === '') return;
    container.append(element('p', className, `${label}: ${value}`));
  }

  function showProductNotFound() {
    document.title = `Producto no encontrado | LOUISE COLOR'S`;
    const empty = element('section', 'product-detail-empty');
    const emptyTitle = element('h1', '', 'No encontramos ese producto.');
    emptyTitle.id = 'product-detail-title';
    empty.append(emptyTitle);
    const backLink = element('a', 'product-back-link', 'Volver al catálogo');
    backLink.href = './';
    empty.append(backLink);
    productView.setAttribute('aria-labelledby', emptyTitle.id);
    productView.replaceChildren(empty);
  }

  async function renderDetail(id) {
    productView.setAttribute('aria-busy', 'true');
    showMessage('Cargando producto…');
    try {
      const product = await api.getProductById(id);
      document.title = `${product.nombre} | LOUISE COLOR'S`;
      const detail = element('article', 'product-detail');
      const backLink = element('a', 'product-back-link', '← Volver a productos');
      backLink.href = './';

      const imageFrame = element('div', 'product-detail-image');
      const image = element('img');
      image.src = product.imagen;
      image.alt = product.nombre;
      imageFrame.append(image);

      const info = element('div', 'product-detail-info');
      info.append(element('p', 'product-brand', product.marca));
      const title = element('h1', 'product-detail-title', product.nombre);
      title.id = 'product-detail-title';
      info.append(title);
      info.append(element('p', 'product-category', product.categoriaNombre));
      appendOptionalDetail(info, 'Presentación', product.presentacion, 'product-presentation');
      appendOptionalDetail(info, 'Precio', priceText(product), 'product-price');
      appendOptionalDetail(info, 'Descripción', product.descripcion, 'product-description');

      productView.setAttribute('aria-labelledby', title.id);
      detail.append(backLink, imageFrame, info);
      productView.replaceChildren(detail);
    } catch (error) {
      if (error.status === 404) {
        showProductNotFound();
      } else {
        showMessage(error.message || 'No pudimos cargar el producto.', {
          retry: () => renderDetail(id),
          linkToCatalog: true,
        });
      }
    } finally {
      productView.removeAttribute('aria-busy');
    }
  }

  function populateSelect(select, options, valueFor, labelFor) {
    options.forEach((item) => {
      const option = document.createElement('option');
      option.value = valueFor(item);
      option.textContent = labelFor(item);
      select.append(option);
    });
  }

  function updateFilters() {
    currentPage = 1;
    renderCatalog();
  }

  async function initializeCatalog() {
    try {
      const [categoryList, brandList] = await Promise.all([
        api.listCategories(),
        api.listBrands(),
      ]);
      populateSelect(categoryFilter, categoryList, ({ slug }) => slug, ({ nombre }) => nombre);
      populateSelect(brandFilter, brandList, ({ nombre }) => nombre, ({ nombre }) => nombre);
      await renderCatalog();
    } catch (error) {
      showMessage(error.message || 'No pudimos cargar los filtros del catálogo.', {
        retry: initializeCatalog,
      });
    }
  }

  const selectedProductId = new URLSearchParams(window.location.search).get('producto');
  if (selectedProductId) {
    document.querySelector('.catalog-heading').hidden = true;
    document.querySelector('.catalog-controls').hidden = true;
    priceHelp.hidden = true;
    productCount.hidden = true;
    pagination.hidden = true;
    renderDetail(selectedProductId);
  } else {
    searchInput.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(updateFilters, 250);
    });
    categoryFilter.addEventListener('change', updateFilters);
    brandFilter.addEventListener('change', updateFilters);
    sortSelect.addEventListener('change', updateFilters);
    initializeCatalog();
  }
})();
