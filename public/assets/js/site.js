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

  // Barra de progreso, parallax del hero y línea del recorrido
  const bar = document.createElement('div'); bar.className = 'scroll-progress'; document.body.prepend(bar);
  const par = document.querySelector('[data-parallax]');
  const flow = document.querySelector('.flow');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const onScrollFx = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
    if (par && !reduce && scrollY < innerHeight) par.style.transform = 'translateY(' + scrollY * 0.18 + 'px)';
    if (flow) {
      const r = flow.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / (r.height + innerHeight * 0.2)));
      flow.style.setProperty('--p', (p * 100).toFixed(0) + '%');
    }
  };
  addEventListener('scroll', onScrollFx, { passive: true }); onScrollFx();

  // Contadores animados
  const counters = document.querySelectorAll('[data-count]');
  const run = (el) => {
    const end = Number(el.dataset.count), suf = el.dataset.suffix || '';
    if (reduce) return;
    const t0 = performance.now(), dur = 1600;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      el.textContent = v.toLocaleString('en-US') + suf;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const co = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { run(e.target); co.unobserve(e.target); } }), { threshold: 0.6 });
    counters.forEach((c) => co.observe(c));
  }

  // Selector de modalidad según n.º de departamentos
  document.querySelectorAll('[data-picker]').forEach((p) => {
    const range = p.querySelector('input[type=range]'), out = p.querySelector('[data-pick-out]'), cta = p.querySelector('[data-pick-cta]');
    const upd = () => {
      const n = Number(range.value);
      const plan = n < 30 ? 'Preferente' : n < 80 ? 'Intermedio' : 'Gestor';
      out.textContent = n >= 200 ? '200+' : n;
      p.querySelectorAll('.pick-plan, .picker-bar span').forEach((el) => el.classList.toggle('is-active', el.dataset.plan === plan));
      const msg = 'Hola, mi edificio tiene ' + out.textContent + ' departamentos y me interesa la modalidad ' + plan + '.';
      cta.href = 'https://wa.me/' + p.dataset.wa + '?text=' + encodeURIComponent(msg);
    };
    range.addEventListener('input', upd); upd();
  });

  // Maqueta 3D: rotación por scroll + arrastre, apertura del podio y enfoque por área
  document.querySelectorAll('[data-model]').forEach((sec) => {
    const scene = sec.querySelector('[data-scene]'), stage = sec.querySelector('[data-stage]');
    const info = sec.querySelector('[data-area-info]');
    const names = {}; sec.querySelectorAll('[data-area-btn]').forEach((b) => { names[b.dataset.areaBtn] = b.textContent.replace(/^\d+/, ''); });
    const text = {
      terraza: 'Espacio en lo alto de las torres para reuniones y descanso.', piscina: 'Control de uso, limpieza y mantenimiento del equipo.',
      parrillas: 'Reservas ordenadas y cuidado de la zona de parrillas.', patios: 'Mantenimiento de las áreas verdes y espacios abiertos.',
      juegos: 'Un espacio seguro para los niños del edificio.', sum: 'Sala de uso múltiple: asambleas, reuniones y eventos.',
      gimnasio: 'Mantenimiento de equipos y control de horarios.', 'sala-ninos': 'Ambiente interior para los más pequeños.',
    };
    const interior = ['sum', 'gimnasio', 'sala-ninos'];
    let drag = 0, p = 0, focus = null, auto = 0, down = null;
    const render = () => {
      const open = focus ? (interior.includes(focus) ? 1 : 0) : Math.min(1, Math.max(0, (p - 0.35) / 0.3));
      const inside = focus && interior.includes(focus);
      const ry = (inside ? -14 : -40 + p * 80) + drag + auto;
      const rx = inside ? -34 : -24 + p * 6;
      const s = Math.min(1, stage.clientWidth / 720) * (innerWidth < 900 ? 1.05 : 1);
      scene.style.setProperty('--ry', ry + 'deg'); scene.style.setProperty('--rx', rx + 'deg'); scene.style.setProperty('--s', s.toFixed(3));
      scene.style.setProperty('--shell', (1 - open * 0.96).toFixed(2));
    };
    const onScroll = () => {
      const r = sec.getBoundingClientRect();
      p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      render();
    };
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
    stage.addEventListener('pointerdown', (e) => { down = { x: e.clientX, d: drag }; stage.setPointerCapture(e.pointerId); });
    stage.addEventListener('pointermove', (e) => { if (down) { drag = down.d + (e.clientX - down.x) * 0.35; render(); } });
    const up = () => { down = null; };
    stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
    const setFocus = (id) => {
      focus = focus === id ? null : id;
      scene.classList.add('is-anim'); setTimeout(() => scene.classList.remove('is-anim'), 800);
      scene.classList.toggle('has-focus', Boolean(focus));
      scene.classList.toggle('focus-in', Boolean(focus) && interior.includes(focus));
      scene.querySelectorAll('.bx').forEach((b) => b.classList.toggle('is-hot', Boolean(focus) && b.dataset.area === focus));
      sec.querySelectorAll('[data-area-btn]').forEach((b) => b.classList.toggle('is-on', b.dataset.areaBtn === focus));
      scene.querySelectorAll('[data-pin]').forEach((b) => b.classList.toggle('is-on', b.dataset.pin === focus));
      info.innerHTML = focus ? '<strong>' + names[focus].trim() + '</strong><span>' + text[focus] + '</span>' : '<strong>Toca un área</strong><span>Descubre qué espacios acompañamos en la gestión diaria.</span>';
      render();
    };
    sec.querySelectorAll('[data-area-btn]').forEach((b) => b.addEventListener('click', () => setFocus(b.dataset.areaBtn)));
    scene.querySelectorAll('[data-pin]').forEach((b) => b.addEventListener('click', () => setFocus(b.dataset.pin)));
  });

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
