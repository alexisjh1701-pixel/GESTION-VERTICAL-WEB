import { site } from '../data/site.mjs';
import { images } from '../data/images.mjs';
import { buildings } from '../data/buildings.mjs';
import { layout, esc } from '../lib/layout.mjs';
import { icon } from '../lib/icons.mjs';
import { pageHero, buildingCard, btn, waBtn, ctaBand, crumbsJsonLd, img, refTag, breadcrumbs } from '../lib/components.mjs';

export function buildingsIndex() {
  const crumbs = [{ label: 'Inicio', href: '/' }, { label: 'Edificios', href: '/edificios/' }];
  const body = `
${pageHero({
  crumbs,
  eyebrow: 'Portafolio',
  title: 'Edificios que gestionamos',
  lead: 'Comunidades reales, necesidades diferentes y trabajo cotidiano. Estos son algunos de los edificios que confían en Gestión Vertical.',
})}

<section class="section section--tight section--paper">
  <div class="container">
    <div class="building-grid">${buildings.map((b, i) => buildingCard(b, { i })).join('')}
      <div class="building-card building-card--soon" data-reveal>
        <span class="service-card-icon">${icon('building')}</span>
        <h3>Más edificios próximamente</h3>
        <p>Seguimos incorporando las fichas de otras comunidades que gestionamos.</p>
      </div>
    </div>
    <p class="review-note">${icon('eye')} Las fotografías son referenciales y se reemplazarán por imágenes reales de cada edificio, con autorización de sus juntas.</p>
  </div>
</section>

${ctaBand({
  eyebrow: '¿Quieres que tu edificio sea el próximo?',
  title: 'Evaluemos juntos la gestión de tu comunidad',
  actions: `${btn('Solicitar una evaluación', site.landingPath, 'light')} ${waBtn('WhatsApp')}`,
  image: images.coast,
})}
`;
  return layout({
    path: '/edificios/',
    title: 'Edificios que gestionamos en Lima',
    description: 'Conoce algunos de los edificios residenciales administrados por Gestión Vertical en Lima: NOVA, Nuevo Rancho, LUX, ICONIK, Jardines de Santa Beatriz, Quarzo, Camacho y otros.',
    body,
    jsonld: [crumbsJsonLd(crumbs)],
  });
}

export function buildingDetail(b) {
  const path = `/edificios/${b.slug}/`;
  const crumbs = [{ label: 'Inicio', href: '/' }, { label: 'Edificios', href: '/edificios/' }, { label: b.name, href: path }];
  const others = buildings.filter((x) => x.slug !== b.slug).slice(0, 3);
  const pending = '<span class="is-pending">Por confirmar</span>';

  const body = `
<section class="bld-hero">
  <div class="bld-hero-media">${img(b.photo, { w: 1800, h: 900, eager: true })}${refTag(b.photo, 'ref-tag--hero')}</div>
  <div class="container bld-hero-inner">
    ${breadcrumbs(crumbs, true)}
    <p class="eyebrow eyebrow--light">Edificio gestionado por Gestión Vertical</p>
    <h1>${esc(b.name)}</h1>
  </div>
</section>

<section class="section section--tight">
  <div class="container bld-layout">
    <div class="bld-main" data-reveal>
      <h2>Sobre el edificio</h2>
      ${b.description ? `<p class="section-lead">${esc(b.description)}</p>` : '<p class="section-lead is-pending-block">La descripción de este edificio está en preparación. Pronto compartiremos más información sobre la comunidad y el trabajo que realizamos.</p>'}
      <h3 class="bld-subtitle">Galería</h3>
      <div class="bld-gallery">
        <div class="bld-gallery-item">${img(b.photo, { w: 900, h: 600, sizes: '(min-width: 900px) 40vw, 100vw' })}${refTag(b.photo)}</div>
        <div class="bld-gallery-item bld-gallery-item--empty">${icon('building')}<span>Fotografías reales<br>en preparación</span></div>
      </div>
    </div>
    <aside class="bld-facts" data-reveal>
      <h2 class="bld-facts-title">Ficha</h2>
      <dl>
        <div><dt>Edificio</dt><dd>${esc(b.name)}</dd></div>
        <div><dt>Distrito</dt><dd>${b.district ? esc(b.district) : pending}</dd></div>
        <div><dt>Tipo</dt><dd>Residencial</dd></div>
        <div><dt>Gestión</dt><dd>Gestión Vertical</dd></div>
      </dl>
      ${btn('¿Vives aquí? Contáctanos', '/contacto/', 'primary', { cls: 'btn--block' })}
    </aside>
  </div>
</section>

<section class="section section--paper">
  <div class="container">
    <div class="section-head section-head--split"><div><p class="eyebrow">Otros edificios</p><h2>Más comunidades que gestionamos</h2></div>${btn('Ver todos', '/edificios/', 'ghost')}</div>
    <div class="building-grid">${others.map((x, i) => buildingCard(x, { i })).join('')}</div>
  </div>
</section>
`;
  return layout({
    path,
    title: `Edificio ${b.name}`,
    description: `${b.name}: edificio residencial${b.district ? ` en ${b.district}` : ' en Lima'} gestionado por Gestión Vertical.`,
    body,
    ogImage: b.photo.src,
    jsonld: [crumbsJsonLd(crumbs)],
  });
}
