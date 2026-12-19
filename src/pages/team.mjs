import { site } from '../data/site.mjs';
import { teamAreas, teamCount } from '../data/team.mjs';
import { layout, esc } from '../lib/layout.mjs';
import { icon } from '../lib/icons.mjs';
import { pageHero, personCard, avatar, btn, waBtn, ctaBand, crumbsJsonLd } from '../lib/components.mjs';

const orgNode = (area, { lead = false } = {}) => {
  const first = area.members[0];
  const many = area.members.length > 1;
  return `<a class="org-node${lead ? ' org-node--lead' : ''}" href="#${area.id}">
    <span class="org-node-area">${icon(area.icon)} ${area.name}</span>
    ${many
      ? `<span class="org-node-people">${area.members.slice(0, 4).map((p) => avatar(p, 'avatar--xs')).join('')}${area.members.length > 4 ? `<span class="avatar-more avatar-more--xs">+${area.members.length - 4}</span>` : ''}</span><span class="org-node-name">${area.members.length} personas</span>`
      : `<span class="org-node-person">${avatar(first, 'avatar--sm')}<span><strong>${esc(first.name)}</strong><small>${esc(first.role ?? area.name)}</small></span></span>`}
  </a>`;
};

export default function teamPage() {
  const crumbs = [{ label: 'Inicio', href: '/' }, { label: 'Equipo', href: '/equipo/' }];
  const byId = Object.fromEntries(teamAreas.map((a) => [a.id, a]));
  const lower = ['gestion', 'finanzas', 'tecnica', 'rrhh'].map((id) => byId[id]);

  const body = `
${pageHero({
  crumbs,
  eyebrow: 'Nuestro equipo',
  title: 'Las personas detrás de cada edificio',
  lead: `Somos un equipo de ${teamCount} personas organizadas por áreas para acompañar a cada comunidad: desde la dirección hasta la gestión diaria, las finanzas y el soporte técnico.`,
})}

<section class="section section--tight">
  <div class="container">
    <div class="org" data-reveal>
      <p class="org-caption">${icon('layers')} Estructura organizacional</p>
      <div class="org-level">${orgNode(byId.direccion, { lead: true })}</div>
      <div class="org-line"></div>
      <div class="org-level">${orgNode(byId.coordinacion)}</div>
      <div class="org-line"></div>
      <div class="org-branches">${lower.map((a) => `<div class="org-branch">${orgNode(a)}</div>`).join('')}</div>
    </div>
  </div>
</section>

${teamAreas
  .map(
    (a, i) => `<section class="section section--tight team-area${i % 2 ? '' : ' section--paper'}" id="${a.id}">
  <div class="container">
    <div class="team-area-head" data-reveal>
      <span class="service-card-icon">${icon(a.icon)}</span>
      <div><h2>${a.name}</h2><p>${a.summary}</p></div>
      <span class="team-area-count">${a.members.length} ${a.members.length === 1 ? 'persona' : 'personas'}</span>
    </div>
    <div class="person-grid${a.members.length === 1 ? ' person-grid--single' : ''}">${a.members.map((p) => personCard(p, a)).join('')}</div>
  </div>
</section>`,
  )
  .join('')}

<section class="section section--tight">
  <div class="container">
    <p class="review-note">${icon('user')} Las fotografías oficiales, cargos y perfiles de cada integrante se incorporarán una vez validados por Gestión Vertical.</p>
  </div>
</section>

${ctaBand({
  eyebrow: 'Un equipo para tu edificio',
  title: 'Conversemos sobre cómo podemos acompañar a tu comunidad',
  actions: `${btn('Contactar al equipo', '/contacto/', 'light')} ${waBtn('WhatsApp')}`,
})}
`;
  return layout({
    path: '/equipo/',
    title: 'Nuestro equipo',
    description: 'Conoce al equipo de Gestión Vertical: dirección, coordinación, gestión de edificios, administración y finanzas, área técnica y recursos humanos.',
    body,
    jsonld: [crumbsJsonLd(crumbs)],
  });
}
