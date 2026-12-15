(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const year = document.querySelector('#year');
  const heroSlides = [...document.querySelectorAll('.hero-image')];
  const tiltCards = [...document.querySelectorAll('.service-card[data-tilt]')];

  const syncHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  toggle?.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
    nav?.classList.toggle('is-open', !isOpen);
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Abrir menú');
    nav.classList.remove('is-open');
  }));
  if (year) year.textContent = new Date().getFullYear();

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    tiltCards.forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') return;

        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        const rotateX = (0.5 - y) * 16;
        const rotateY = (x - 0.5) * 16;

        card.style.setProperty('--tilt-x', `${rotateX}deg`);
        card.style.setProperty('--tilt-y', `${rotateY}deg`);
        card.style.setProperty('--pointer-x', `${x * 100}%`);
        card.style.setProperty('--pointer-y', `${y * 100}%`);
      });

      card.addEventListener('pointerleave', () => {
        card.style.removeProperty('--tilt-x');
        card.style.removeProperty('--tilt-y');
        card.style.removeProperty('--pointer-x');
        card.style.removeProperty('--pointer-y');
      });
    });
  }

  if (heroSlides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let activeSlide = heroSlides.findIndex((slide) => slide.classList.contains('is-active'));
    if (activeSlide < 0) activeSlide = 0;

    // Wait for both local images to decode while the first frame stays visible.
    Promise.all(heroSlides.map((slide) => (typeof slide.decode === 'function'
      ? slide.decode().catch(() => undefined)
      : Promise.resolve()))).then(() => {
      if (heroSlides.some((slide) => !slide.naturalWidth)) return;

      window.setInterval(() => {
        heroSlides[activeSlide].classList.remove('is-active');
        activeSlide = (activeSlide + 1) % heroSlides.length;
        heroSlides[activeSlide].classList.add('is-active');
      }, 7000);
    });
  }
})();
