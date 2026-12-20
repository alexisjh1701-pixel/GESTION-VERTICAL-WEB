import { existsSync } from 'node:fs';
import { site, waLink } from '../data/site.mjs';
import { images } from '../data/images.mjs';
import { services, differentiators } from '../data/services.mjs';
import { buildings } from '../data/buildings.mjs';
import { teamAreas, teamCount } from '../data/team.mjs';
import { layout } from '../lib/layout.mjs';
import { icon } from '../lib/icons.mjs';
import { img, refTag, sectionHead, statsGrid, howWeWork, planPicker, serviceCard, buildingCard, avatar, partnersMarquee, btn, waBtn, ctaBand } from '../lib/components.mjs';

// Video de portada opcional: coloca public/assets/video/hero.mp4 (horizontal, sin audio, <8 MB) y se activa solo.
const hasVideo = existsSync(new URL('../../public/assets/video/hero.mp4', import.meta.url));

export default function home() {
  const featured = buildings.filter((b) => b.featured).slice(0, 5);
  const others = buildings.filter((b) => !featured.includes(b));
  const direction = teamAreas.find((a) => a.id === 'direccion').members[0];
  const preview = teamAreas.flatMap((a) => a.members).slice(0, 8);

  const body = `
<section class="hero">
  <div class="hero-media" data-parallax>
    <div class="hero-slides">${[images.homeHero, images.landingHero, images.aboutHero].map((im, i) => `<div class="hero-slide" style="--i:${i}">${img(im, { w: 2000, eager: i === 0 })}</div>`).join('')}</div>
    ${hasVideo ? '<video class="hero-video" src="/assets/video/hero.mp4" autoplay muted loop playsinline preload="metadata" aria-hidden="true"></video>' : ''}
    ${refTag(images.homeHero, 'ref-tag--hero')}
  </div>
  <div class="container hero-inner">
    <p class="eyebrow eyebrow--light"><span class="dot"></span> Administración de edificios · Lima</p>
    <h1>Un edificio funciona mejor cuando <em>se gestiona bien.</em></h1>
    <p class="hero-lead">Administramos edificios residenciales con organización, seguimiento y un equipo cercano que acompaña a cada junta y a cada comunidad.</p>
    <div class="actions">
      ${btn('Solicitar una propuesta', '/contacto/', 'light')}
      ${btn('Conocer nuestros servicios', '/servicios/', 'outline-light', { iconName: null })}
    </div>
  </div>
  <ul class="hero-pins" aria-hidden="true">${[['Seguimiento', 68, 14], ['Organización', 80, 32], ['Cercanía', 70, 52], ['Transparencia', 82, 68]].map(([t, x, y], i) => `<li style="--x:${x}%;--y:${y}%;--d:${i * 0.5}s"><i></i><span>${t}</span></li>`).join('')}</ul>
  <a class="hero-cue" href="#contenido-inicio" aria-label="Seguir bajando"><span></span>Sigue bajando</a>
  <div class="hero-strip">
    <div class="container hero-strip-inner">
      <span>${icon('refresh')} Seguimiento</span>
      <span>${icon('layers')} Organización</span>
      <span>${icon('handshake')} Cercanía</span>
      <span>${icon('eye')} Transparencia</span>
    </div>
  </div>
</section>

<section id="contenido-inicio" class="section section--navy stats-band stats-band--home">
  <div class="container">${statsGrid()}</div>
</section>

<section class="section">
  <div class="container intro">
    <div class="intro-media" data-reveal>${img(images.homeIntro, { w: 900, h: 1000, sizes: '(min-width: 900px) 45vw, 100vw' })}${refTag(images.homeIntro)}</div>
    <div class="intro-copy" data-reveal>
      <p class="eyebrow">Quiénes somos</p>
      <h2>Gestionar no es solo resolver. <span class="text-blue">Es organizar para que las cosas funcionen.</span></h2>
      <p class="section-lead">Gestión Vertical es una empresa peruana dedicada a la administración y gestión de edificios residenciales. Trabajamos junto a las comunidades para coordinar sus necesidades, acompañar a sus juntas y dar seguimiento a la operación de cada edificio.</p>
      <ul class="check-list">
        <li>${icon('check')} Gestión administrativa, operativa y técnica</li>
        <li>${icon('check')} Un equipo con áreas especializadas</li>
        <li>${icon('check')} Comunicación clara con la junta y los propietarios</li>
      </ul>
      ${btn('Conocer Gestión Vertical', '/nosotros/', 'text')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrow: 'Cómo trabajamos', title: 'De la primera conversación al seguimiento diario', lead: 'Un camino claro para que tu junta sepa qué esperar en cada etapa.', center: true })}
    ${howWeWork()}
  </div>
</section>

<section class="section section--paper">
  <div class="container">
    ${sectionHead({ eyebrow: 'Servicios', title: 'Una modalidad de administración para cada edificio', lead: 'Preferente, Intermedio y Gestor: elige el nivel de acompañamiento que tu comunidad necesita.', action: btn('Ver todos los servicios', '/servicios/', 'ghost') })}
    <div class="service-grid">${services.map(serviceCard).join('')}</div>
  </div>
</section>

<section class="section section--mist">
  <div class="container">
    ${sectionHead({ eyebrow: 'Elige tu modalidad', title: '¿Qué modalidad se ajusta a tu edificio?', lead: 'Mueve el control según el tamaño de tu edificio y mira cuál te conviene.', center: true })}
    ${planPicker()}
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrow: 'Edificios que gestionamos', title: 'Comunidades que confían en nuestra gestión', lead: 'Cada edificio tiene necesidades distintas. Conoce algunas de las comunidades con las que trabajamos.', action: btn('Ver todos los edificios', '/edificios/', 'ghost') })}
    <div class="building-grid building-grid--home">${featured.map((b, i) => buildingCard(b, { tall: i === 0, i })).join('')}</div>
    <p class="also" data-reveal>También gestionamos: ${others.map((b) => `<a href="/edificios/${b.slug}/">${b.name}</a>`).join(' · ')} y otros.</p>
  </div>
</section>

<section class="section section--tight partners">
  <div class="container">
    <p class="eyebrow partners-title">Nuestros aliados</p>
  </div>
  ${partnersMarquee()}
</section>

<section class="section section--navy">
  <div class="container team-teaser">
    <div class="team-teaser-copy" data-reveal>
      <p class="eyebrow eyebrow--light">Nuestro equipo</p>
      <h2>Detrás de cada edificio, hay personas.</h2>
      <p>La gestión se construye con un equipo: dirección, coordinación, gestión de edificios, pagos, contabilidad, área técnica y recursos humanos trabajando en conjunto.</p>
      ${btn('Conocer al equipo', '/equipo/', 'light')}
    </div>
    <div class="team-teaser-visual" data-reveal>
      <div class="mini-org">
        <div class="mini-org-top">${avatar(direction)}<div><strong>${direction.name}</strong><span>${direction.role}</span></div></div>
        <div class="mini-org-areas">${teamAreas
          .filter((a) => a.id !== 'direccion')
          .map((a) => `<div class="mini-org-area">${icon(a.icon)}<strong>${a.name}</strong><span>${a.members.length} ${a.members.length === 1 ? 'persona' : 'personas'}</span></div>`)
          .join('')}</div>
        <div class="avatar-stack">${preview.map((p) => avatar(p, 'avatar--sm')).join('')}<span class="avatar-more">${teamCount} personas</span></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper">
  <div class="container">
    ${sectionHead({ eyebrow: 'Cómo trabajamos', title: 'Lo que hace distinta nuestra forma de gestionar', center: true })}
    <div class="diff-grid">${differentiators
      .map((d, i) => `<div class="diff-item" data-reveal style="--d:${i * 70}ms"><span class="diff-icon">${icon(d.icon)}</span><h3>${d.title}</h3><p>${d.text}</p></div>`)
      .join('')}</div>
  </div>
</section>

${ctaBand({
  eyebrow: 'Para juntas y propietarios',
  title: '¿Tu edificio necesita una gestión diferente?',
  text: 'Cuéntanos la situación de tu comunidad. Conversemos y evaluemos juntos una propuesta para tu edificio.',
  image: images.coast,
  actions: `${btn('Solicitar una evaluación', site.landingPath, 'light')} ${waBtn('Hablar por WhatsApp')}`,
})}
`;

  return layout({
    path: '/',
    title: 'Administración de edificios residenciales en Lima',
    description: 'Gestión Vertical administra edificios residenciales en Lima con organización, seguimiento y un equipo cercano. Gestión administrativa, operativa, técnica y de proveedores.',
    body,
    ogImage: images.homeHero.src,
    bodyClass: 'page-home',
  });
}
