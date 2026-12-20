import { site, waLink, districts } from '../data/site.mjs';
import { imgAttrs } from '../data/images.mjs';
import { initials } from '../data/team.mjs';
import { services } from '../data/services.mjs';
import { partners } from '../data/partners.mjs';
import { categoryName } from '../data/knowledge.mjs';
import { icon, whatsappIcon } from './icons.mjs';
import { esc } from './layout.mjs';

export const refTag = (image, cls = '') =>
  image?.referential ? `<span class="ref-tag ${cls}">Foto referencial</span>` : '';

export function img(image, opts = {}) {
  const { cls = '', eager = false, ...rest } = opts;
  return `<img ${imgAttrs(image, rest)} alt="${esc(image.alt)}" class="${cls}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

export function breadcrumbs(crumbs, light = false) {
  return `<nav class="crumbs${light ? ' crumbs--light' : ''}" aria-label="Ruta de navegación"><ol>${crumbs
    .map((c, i) => (i === crumbs.length - 1 ? `<li aria-current="page">${esc(c.label)}</li>` : `<li><a href="${c.href}">${esc(c.label)}</a></li>`))
    .join('')}</ol></nav>`;
}

export function crumbsJsonLd(crumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      ...(site.siteUrl && c.href ? { item: site.siteUrl + c.href } : {}),
    })),
  };
}

/** Cabecera de páginas internas. Con `image` se muestra en formato foto. */
export function pageHero({ eyebrow, title, lead, crumbs, image, actions = '' }) {
  if (image) {
    return `<section class="page-hero page-hero--image">
  <div class="page-hero-media">${img(image, { w: 1800, eager: true })}${refTag(image)}</div>
  <div class="container page-hero-inner">
    ${crumbs ? breadcrumbs(crumbs, true) : ''}
    ${eyebrow ? `<p class="eyebrow eyebrow--light">${eyebrow}</p>` : ''}
    <h1>${title}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
    ${actions ? `<div class="actions">${actions}</div>` : ''}
  </div>
</section>`;
  }
  return `<section class="page-hero">
  <div class="container page-hero-inner">
    ${crumbs ? breadcrumbs(crumbs) : ''}
    ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
    <h1>${title}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
    ${actions ? `<div class="actions">${actions}</div>` : ''}
  </div>
</section>`;
}

export function sectionHead({ eyebrow, title, lead, action, center = false, light = false }) {
  return `<div class="section-head${center ? ' section-head--center' : ''}${action ? ' section-head--split' : ''}" data-reveal>
  <div>
    ${eyebrow ? `<p class="eyebrow${light ? ' eyebrow--light' : ''}">${eyebrow}</p>` : ''}
    <h2>${title}</h2>
    ${lead ? `<p class="section-lead">${lead}</p>` : ''}
  </div>
  ${action ?? ''}
</div>`;
}

export const btn = (label, href, variant = 'primary', { ext = false, iconName = 'arrow-right', cls = '' } = {}) =>
  `<a class="btn btn--${variant} ${cls}" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${label}${iconName ? ` ${icon(iconName)}` : ''}</a>`;

export const waBtn = (label = 'Escríbenos por WhatsApp', message, variant = 'wa') =>
  `<a class="btn btn--${variant}" href="${waLink(message)}" target="_blank" rel="noopener">${whatsappIcon} ${label}</a>`;

export function serviceCard(s, i) {
  return `<a class="service-card service-card--photo" href="/servicios/#${s.slug}" data-reveal style="--d:${i * 60}ms">
  <div class="service-card-media">${img(s.photo, { w: 640, h: 400, sizes: '(min-width: 1024px) 30vw, 100vw' })}${refTag(s.photo)}</div>
  <span class="service-card-icon">${icon(s.icon)}</span>
  <h3>${s.name}</h3>
  <p>${s.summary}</p>
  <span class="link-arrow">Ver servicio ${icon('arrow-right')}</span>
</a>`;
}

export function buildingCard(b, { tall = false, i = 0 } = {}) {
  return `<a class="building-card${tall ? ' building-card--tall' : ''}" href="/edificios/${b.slug}/" data-reveal style="--d:${i * 60}ms">
  <div class="building-card-media">${img(b.photo, { w: 800, h: tall ? 1000 : 640, sizes: '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw' })}${refTag(b.photo)}</div>
  <div class="building-card-body">
    <p class="building-card-meta">${icon('pin')} ${b.district ? esc(b.district) : 'Lima · distrito por confirmar'}</p>
    <h3>${esc(b.name)}</h3>
    ${b.description ? `<p class="building-card-desc">${esc(b.description)}</p>` : ''}
    <span class="link-arrow">Conocer más ${icon('arrow-right')}</span>
  </div>
</a>`;
}

const portrait = (src, px) =>
  src.startsWith('https://images.unsplash.com')
    ? `${src}?auto=format&fit=crop&crop=faces&q=72&w=${px}&h=${Math.round(px * 1.2)}`
    : src;

export function avatar(person, size = '') {
  if (person.photo) {
    const src = person.photo.startsWith('https://images.unsplash.com') ? `${person.photo}?auto=format&fit=crop&crop=faces&q=70&w=160&h=160` : person.photo;
    return `<img class="avatar ${size}" src="${src}" alt="${esc(person.name)}" width="80" height="80" loading="lazy" decoding="async">`;
  }
  return `<span class="avatar avatar--placeholder ${size}" role="img" aria-label="Fotografía pendiente de ${esc(person.name)}"><span>${initials(person.name)}</span></span>`;
}

export function personCard(p, area) {
  const media = p.photo
    ? `<img src="${portrait(p.photo, 480)}" srcset="${portrait(p.photo, 360)} 360w, ${portrait(p.photo, 600)} 600w" sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" alt="${esc(p.name)}, ${esc(p.role ?? area.name)}" loading="lazy" decoding="async">`
    : `<span class="person-card-initials">${initials(p.name)}</span>`;
  return `<article class="person-card" data-reveal>
  <div class="person-card-media">${media}</div>
  <div class="person-card-body">
    <h3 class="h4">${esc(p.name)}</h3>
    <p class="person-role">${esc(p.role ?? area.name)}</p>
    ${p.specialty ? `<p class="person-meta">${esc(p.specialty)}</p>` : ''}
    ${p.bio ? `<p class="person-bio">${esc(p.bio)}</p>` : ''}
  </div>
</article>`;
}

export function articleCard(a, i = 0) {
  const live = Boolean(a.body);
  const inner = `<p class="article-card-cat">${categoryName(a.category)}</p>
  <h3>${esc(a.title)}</h3>
  ${a.description ? `<p>${esc(a.description)}</p>` : ''}
  <span class="article-card-foot">${live ? `${icon('clock')} ${a.readingTime} min de lectura` : `${icon('calendar')} Próximamente`}</span>`;
  return live
    ? `<a class="article-card" href="/conocimiento/${a.slug}/" data-category="${a.category}" data-reveal style="--d:${i * 50}ms">${inner}</a>`
    : `<div class="article-card article-card--soon" data-category="${a.category}" data-reveal style="--d:${i * 50}ms">${inner}</div>`;
}

export function ctaBand({ eyebrow = '', title, text, actions, image }) {
  return `<section class="cta-band">
  ${image ? `<div class="cta-band-media">${img(image, { w: 1800 })}</div>` : ''}
  <div class="container cta-band-inner" data-reveal>
    <div>
      ${eyebrow ? `<p class="eyebrow eyebrow--light">${eyebrow}</p>` : ''}
      <h2>${title}</h2>
      ${text ? `<p>${text}</p>` : ''}
    </div>
    <div class="actions">${actions}</div>
  </div>
</section>`;
}

const propertyTypes = ['Edificio residencial', 'Condominio', 'Local comercial / oficinas', 'Edificio nuevo'];
// Modalidades tomadas de gestionvertical.com (sitio actual de la empresa).
const servicePlans = [
  { name: 'Preferente', desc: 'Gestión virtual para edificios pequeños.', points: ['Atención 100% virtual', 'Pagos online', 'Reportes mensuales'] },
  { name: 'Intermedio', desc: 'Servicio semipresencial para edificios medianos.', points: ['Visitas programadas', 'Soporte prioritario', 'Gestión de mantenimiento'] },
  { name: 'Gestor', desc: 'Servicio completo para edificios grandes.', points: ['Atención presencial', 'Gestor dedicado', 'Soluciones personalizadas'] },
];
const unitsOptions = ['Menos de 20', '20 a 40', '41 a 80', '81 a 150', 'Más de 150', 'No estoy seguro'];
const situationOptions = [
  'Tenemos administración y buscamos cambiar',
  'No tenemos administración',
  'Edificio nuevo o recién entregado',
  'Solo estamos evaluando opciones',
];
export const problemOptions = [
  'Interrupciones de servicios',
  'Problemas de mantenimiento',
  'Falta de seguimiento',
  'Proveedores que no cumplen',
  'Comunicación deficiente',
  'Información administrativa poco clara',
  'Desorganización general',
  'Otro',
];

export const field = (label, control, { full = false, optional = false } = {}) => {
  const tag = control.startsWith('<div') ? 'div' : 'label';
  return `<${tag} class="field${full ? ' field--full' : ''}"><span class="field-label">${label}${optional ? ' <em>(opcional)</em>' : ''}</span>${control}</${tag}>`;
};

export const select = (name, options, required = false) =>
  `<select name="${name}"${required ? ' required' : ''}><option value="">Selecciona una opción</option>${options.map((o) => `<option>${o}</option>`).join('')}</select>`;

/** Formulario que compone un mensaje y lo abre en WhatsApp (sin backend). */
export function leadForm({ variant = 'landing', id = 'form' } = {}) {
  const landing = variant === 'landing';
  const chips = propertyTypes.map((t, i) => `<label class="opt"><input type="radio" name="tipo" value="${t}"${i === 0 ? ' checked' : ''}><span>${t}</span></label>`).join('');
  const plans = servicePlans.map((p) => `<label class="plan"><input type="radio" name="modalidad" value="${p.name}"><span class="plan-body"><strong>${p.name}</strong><small>${p.desc}</small><em>${p.points.join(' · ')}</em></span></label>`).join('')
    + `<label class="plan"><input type="radio" name="modalidad" value="Aún no lo sé" checked><span class="plan-body"><strong>Aún no lo sé</strong><small>Prefiero que me orienten según mi edificio.</small></span></label>`;
  const stepper = `<div class="stepper"><button type="button" data-step="-1" aria-label="Menos">−</button><input name="departamentos" type="number" min="1" max="999" value="40" inputmode="numeric"><button type="button" data-step="1" aria-label="Más">+</button></div>`;
  const fields = [
    landing ? field('Tipo de inmueble', `<div class="opts">${chips}</div>`, { full: true }) : '',
    landing ? field('Modalidad de servicio (referencial)', `<div class="plans">${plans}</div>`, { full: true }) : '',
    field('Nombre y apellido', '<input name="nombre" autocomplete="name" required placeholder="Tu nombre">'),
    field('Teléfono', '<input name="telefono" type="tel" autocomplete="tel" inputmode="tel" required placeholder="9XX XXX XXX">'),
    field('Correo electrónico', '<input name="correo" type="email" autocomplete="email" placeholder="nombre@correo.com">', { optional: true }),
    field('Nombre del edificio', '<input name="edificio" placeholder="Nombre de la comunidad">', { optional: !landing }),
    field('Distrito', `<input name="distrito" list="${id}-distritos" placeholder="¿Dónde está el edificio?"${landing ? ' required' : ''}><datalist id="${id}-distritos">${districts.map((d) => `<option value="${d}">`).join('')}</datalist>`),
    landing ? field('N.º aproximado de departamentos', stepper) : field('N.º aproximado de departamentos', select('departamentos', unitsOptions)),
    landing ? field('Situación actual de la administración', select('situacion', situationOptions, true), { full: true }) : '',
    landing
      ? field('Problema principal', select('problema', problemOptions), { full: true })
      : field('Motivo de contacto', select('motivo', ['Solicitar una propuesta para mi edificio', 'Consulta sobre nuestros servicios', 'Otra consulta'], true), { full: true }),
    field(landing ? 'Cuéntanos brevemente' : 'Mensaje', `<textarea name="mensaje" rows="3" placeholder="${landing ? '¿Qué es lo que más les preocupa hoy?' : '¿En qué podemos ayudarte?'}"></textarea>`, { full: true, optional: true }),
  ].join('');
  return `<form class="lead-form" id="${id}" data-wa-form data-wa-number="${site.whatsapp.number}" data-wa-intro="${landing ? 'Hola, quisiera solicitar una evaluación para la administración de nuestro edificio.' : 'Hola, me comunico desde la web de Gestión Vertical.'}" novalidate>
  <div class="form-grid">${fields}</div>
  ${landing ? '<div class="summary" aria-live="polite"><p class="summary-eyebrow">Resumen de tu solicitud</p><p class="summary-title" data-sum="title"></p><dl><div><dt>Departamentos</dt><dd data-sum="units"></dd></div><div><dt>Modalidad</dt><dd data-sum="plan"></dd></div></dl></div>' : ''}
  <label class="consent"><input type="checkbox" name="consentimiento" required> <span>Acepto que Gestión Vertical me contacte para atender esta solicitud.</span></label>
  <button class="btn btn--primary btn--block" type="submit">${whatsappIcon} ${landing ? 'Enviar y continuar por WhatsApp' : 'Enviar consulta por WhatsApp'}</button>
  <p class="form-note">Al enviar se abrirá WhatsApp con tus datos listos para enviar. No almacenamos la información en este sitio.</p>
  <p class="form-status" role="status" aria-live="polite"></p>
</form>`;
}

export function partnersMarquee() {
  const item = (p) => `<li class="partner">${p.logo ? `<img src="${p.logo}" alt="${esc(p.name)}" loading="lazy" class="${p.crop ? 'is-crop' : ''}">` : `<span class="partner-word">${esc(p.name)}</span>`}</li>`;
  const row = [...partners, ...partners, ...partners, ...partners].map(item).join('');
  return `<div class="marquee" aria-label="Aliados de Gestión Vertical"><ul class="marquee-track">${row}${row}</ul></div>`;
}

/** Formulario del Libro de Reclamaciones (se envía por WhatsApp; sin backend). */
export function claimsForm() {
  const f = [
    field('Nombres', '<input name="nombres" autocomplete="given-name" required>'),
    field('Apellidos', '<input name="apellidos" autocomplete="family-name" required>'),
    field('Tipo de documento', '<select name="tipodoc" required><option>DNI</option><option>Carné de extranjería</option><option>Pasaporte</option><option>RUC</option></select>'),
    field('Número de documento', '<input name="documento" inputmode="numeric" required>'),
    field('Teléfono', '<input name="telefono" type="tel" autocomplete="tel">'),
    field('Correo electrónico', '<input name="correo" type="email" autocomplete="email" required>'),
    field('Tipo de registro', '<select name="registro" required><option>Reclamo</option><option>Queja</option></select>', { full: true }),
    field('Tipo de servicio', '<select name="servicio" required><option>Administración</option><option>Mantenimiento</option><option>Otro</option></select>', { full: true }),
    field('Dirección del servicio', '<input name="direccion" required>', { full: true }),
    field('Fecha del servicio', `<input name="fecha" type="date" value="${new Date().toISOString().slice(0, 10)}">`, { full: true }),
    field('Detalle', '<textarea name="detalle" rows="4" required></textarea>', { full: true }),
    field('Pedido del consumidor', '<textarea name="pedido" rows="4" required></textarea>', { full: true }),
  ].join('');
  return `<form class="lead-form" id="form-reclamo" data-wa-form data-wa-number="${site.whatsapp.number}" data-wa-intro="Libro de Reclamaciones Virtual — Gestión Vertical" novalidate>
  <div class="form-grid">${f}</div>
  <label class="consent"><input type="checkbox" name="declaracion" required> <span>Declaro que los datos consignados son veraces.</span></label>
  <button class="btn btn--primary btn--block" type="submit">${whatsappIcon} Enviar reclamo por WhatsApp</button>
  <p class="form-note">Al enviar se abrirá WhatsApp con tu registro listo para enviar.</p>
  <p class="form-status" role="status" aria-live="polite"></p>
</form>`;
}

const countAttrs = (v) => `data-count="${parseInt(v.replace(/[^0-9]/g, ''), 10)}" data-suffix="${v.replace(/[0-9,.]/g, '')}"`;
export function statsGrid() {
  return `<div class="stats">${site.stats.map((s, i) => `<div class="stat" data-reveal style="--d:${i * 70}ms"><strong ${countAttrs(s.value)}>${s.value}</strong><span>${s.label}</span></div>`).join('')}</div>`;
}

export function howWeWork() {
  const steps = [
    ['chat', 'Conversamos', 'Nos cuentas cómo funciona hoy tu edificio y qué te preocupa.'],
    ['eye', 'Evaluamos', 'Revisamos las necesidades de la comunidad y de su junta.'],
    ['clipboard', 'Proponemos', 'Te presentamos una propuesta a la medida de tu edificio.'],
    ['refresh', 'Acompañamos', 'Gestionamos y damos seguimiento hasta el cierre de cada tema.'],
  ];
  return `<ol class="flow">${steps.map(([ic, t, d], i) => `<li class="flow-step" data-reveal="up" style="--d:${i * 140}ms"><span class="flow-num">${icon(ic)}</span><small>Paso ${i + 1}</small><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>`;
}

export function planPicker() {
  const plans = services.map((s) => `<div class="pick-plan" data-plan="${s.name}"><strong>${s.name}</strong><span>${s.audience}</span><ul>${s.includes.slice(0, 3).map((x) => `<li>${icon('check')} ${x}</li>`).join('')}</ul></div>`).join('');
  return `<div class="picker" data-picker data-wa="${site.whatsapp.number}">
  <div class="picker-ctrl"><label for="pick-range">¿Cuántos departamentos tiene tu edificio?</label>
    <div class="picker-value"><output data-pick-out>40</output><span>departamentos</span></div>
    <input id="pick-range" type="range" min="10" max="200" step="5" value="40">
    <p class="picker-note">Orientativo: la modalidad final se define junto a tu junta.</p></div>
  <div class="picker-bar" aria-hidden="true">${services.map((s) => `<span data-plan="${s.name}">${s.name}</span>`).join('')}</div>
  <div class="picker-plans">${plans}</div>
  <a class="btn btn--primary" data-pick-cta href="#" target="_blank" rel="noopener">${whatsappIcon} Consultar esta modalidad</a>
</div>`;
}
