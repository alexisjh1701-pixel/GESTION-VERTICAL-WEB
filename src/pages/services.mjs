import { site } from '../data/site.mjs';
import { images } from '../data/images.mjs';
import { services } from '../data/services.mjs';
import { teamAreas } from '../data/team.mjs';
import { layout } from '../lib/layout.mjs';
import { icon } from '../lib/icons.mjs';
import { pageHero, img, refTag, btn, waBtn, ctaBand, crumbsJsonLd, avatar } from '../lib/components.mjs';

export default function servicesPage() {
  const crumbs = [{ label: 'Inicio', href: '/' }, { label: 'Servicios', href: '/servicios/' }];

  const body = `
${pageHero({
  crumbs,
  eyebrow: 'Servicios',
  title: 'Servicios: Preferente, Intermedio y Gestor',
  lead: 'Tres modalidades de administración para elegir la que mejor se ajusta al tamaño y las necesidades de tu edificio.',
})}

<nav class="anchor-nav" aria-label="Servicios">
  <div class="container"><ul>${services.map((s) => `<li><a href="#${s.slug}">${icon(s.icon)} ${s.name}</a></li>`).join('')}</ul></div>
</nav>

<section class="section section--tight section--paper">
  <div class="container service-blocks">
    ${services.map((s, i) => `<article class="service-block service-block--plan" id="${s.slug}" data-reveal>
      <div class="service-block-media">${img(s.photo, { w: 800, h: 520, sizes: '(min-width: 1024px) 30vw, 100vw' })}${refTag(s.photo)}</div>
      <div class="service-block-body">
        <p class="service-block-num">${String(i + 1).padStart(2, '0')} · ${s.audience}</p>
        <h2>${s.name}</h2>
        <p class="service-block-lead">${s.description}</p>
        <ul class="check-list">${s.includes.map((x) => `<li>${icon('check')} ${x}</li>`).join('')}</ul>
        <div class="actions">${btn('Solicitar ' + s.name, site.landingPath, 'primary')}</div>
      </div>
    </article>`).join('')}
    <p class="review-note">${icon('file')} El alcance de cada modalidad se ajusta a las necesidades de cada edificio. <span class="is-pending">Contenido en validación.</span></p>
  </div>
</section>

${ctaBand({
  eyebrow: '¿Qué necesita tu edificio?',
  title: 'Armemos una propuesta a la medida de tu comunidad',
  text: 'Conversemos sobre la situación actual de tu edificio y los servicios que necesita.',
  image: images.coast,
  actions: `${btn('Solicitar una propuesta', site.landingPath, 'light')} ${waBtn('WhatsApp')}`,
})}
`;

  return layout({
    path: '/servicios/',
    title: 'Servicios de administración de edificios',
    description: 'Modalidades de administración de edificios en Lima: Preferente (virtual), Intermedio (semipresencial) y Gestor (presencial).',
    body,
    jsonld: [crumbsJsonLd(crumbs)],
  });
}
