(() => {
  // Menú móvil
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');
  if (toggle && nav) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      document.body.classList.toggle('nav-open', open);
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => e.key === 'Escape' && setOpen(false));
    matchMedia('(min-width: 1024px)').addEventListener('change', () => setOpen(false));
  }

  // Sombra del header al hacer scroll
  const header = document.querySelector('.site-header');
  const onScroll = () => header?.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Animaciones de aparición (discretas)
  const items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-visible'));
  }

  // Filtro de categorías (Conocimiento)
  const filter = document.querySelector('[data-filter]');
  if (filter) {
    const cards = document.querySelectorAll('[data-filter-list] [data-category], .article-featured');
    const empty = document.querySelector('.filter-empty');
    filter.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-filter-value]');
      if (!chip) return;
      const value = chip.dataset.filterValue;
      filter.querySelectorAll('.chip').forEach((c) => c.classList.toggle('is-active', c === chip));
      let shown = 0;
      cards.forEach((card) => {
        const show = value === 'all' || card.dataset.category === value;
        card.hidden = !show;
        if (show) { shown++; card.classList.add('is-visible'); }
      });
      if (empty) empty.hidden = shown > 0;
    });
  }

  // Formularios → WhatsApp
  document.querySelectorAll('[data-wa-form]').forEach((form) => {
    const status = form.querySelector('.form-status');
    const sum = (k) => form.querySelector(`[data-sum="${k}"]`);
    const units = form.querySelector('input[name="departamentos"][type="number"]');
    const refresh = () => {
      if (!sum('title')) return;
      const tipo = form.querySelector('input[name="tipo"]:checked')?.value || '';
      const dist = form.querySelector('input[name="distrito"]')?.value.trim();
      sum('title').textContent = tipo + (dist ? ` en ${dist}` : '');
      sum('units').textContent = units?.value || '—';
      sum('plan').textContent = form.querySelector('input[name="modalidad"]:checked')?.value || '—';
    };
    form.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => {
      units.value = Math.min(999, Math.max(1, (parseInt(units.value, 10) || 0) + Number(b.dataset.step)));
      refresh();
    }));
    form.addEventListener('input', refresh);
    form.addEventListener('change', refresh);
    refresh();
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        const first = form.querySelector(':invalid');
        first?.focus();
        if (status) status.textContent = 'Revisa los campos marcados para continuar.';
        return;
      }
      const lines = [form.dataset.waIntro, ''];
      form.querySelectorAll('input, select, textarea').forEach((el) => {
        if (el.type === 'checkbox' || (el.type === 'radio' && !el.checked) || !el.value.trim()) return;
        const label = el.closest('.field')?.querySelector('.field-label')?.childNodes[0]?.textContent.trim();
        if (label) lines.push(`• ${label}: ${el.value.trim()}`);
      });
      const url = `https://wa.me/${form.dataset.waNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener');
      if (status) status.textContent = 'Listo. Se abrió WhatsApp con tu mensaje: solo presiona enviar.';
      form.classList.add('is-sent');
    });
  });
})();
