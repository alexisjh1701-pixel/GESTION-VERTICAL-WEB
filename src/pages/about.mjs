import { site } from '../data/site.mjs';
import { images } from '../data/images.mjs';
import { differentiators } from '../data/services.mjs';
import { buildings } from '../data/buildings.mjs';
import { teamAreas, teamCount } from '../data/team.mjs';
import { layout } from '../lib/layout.mjs';
import { icon } from '../lib/icons.mjs';
import { pageHero, sectionHead, btn, waBtn, ctaBand, statsGrid, howWeWork, crumbsJsonLd, img, refTag } from '../lib/components.mjs';

// PENDIENTE: valores corporativos a validar con Gestión Vertical.
const values = [
  { icon: 'shield', title: 'Confianza', text: 'Cumplir lo que se acuerda con cada comunidad.' },
  { icon: 'eye', title: 'Transparencia', text: 'Información clara para la junta y los propietarios.' },
  { icon: 'layers', title: 'Organización', text: 'Procesos y prioridades definidas para cada edificio.' },
  { icon: 'heart', title: 'Cercanía', text: 'Un trato humano con quienes viven en cada edificio.' },
  { icon: 'clipboard', title: 'Profesionalismo', text: 'Un equipo con áreas y responsabilidades claras.' },
];

export default function aboutPage() {
  const crumbs = [{ label: 'Inicio', href: '/' }, { label: 'Nosotros', href: '/nosotros/' }];
  const body = `
${pageHero({
  crumbs,
  image: images.aboutHero,
  eyebrow: 'Nosotros',
  title: 'Una administradora peruana enfocada en edificios residenciales',
  lead: 'Gestión Vertical nace para que los edificios funcionen mejor: con organización, seguimiento y un equipo comprometido con cada comunidad.',
})}

<section class="section">
  <div class="container split split--wide">
    <div data-reveal>
      <p class="eyebrow">La empresa</p>
      <h2>Gestionamos edificios. <span class="text-blue">Acompañamos comunidades.</span></h2>
    </div>
    <div data-reveal>
      <p class="section-lead">Somos una empresa peruana dedicada a la administración y gestión de edificios residenciales en Lima. Trabajamos junto a las juntas de propietarios para coordinar las necesidades de cada comunidad y dar seguimiento a la operación de sus edificios.</p>
      <p>Hoy contamos con un equipo de ${teamCount} personas organizadas en ${teamAreas.length} áreas y gestionamos comunidades como ${buildings.slice(0, 4).map((b) => b.name).join(', ')}, entre otras.</p>
    </div>
  </div>
</section>

<section class="section section--navy stats-band">
  <div class="container">
    ${statsGrid()}
  </div>
</section>

<section class="section">
  <div class="container mv">
    <article class="mv-card" data-reveal>${icon('compass')}<h2 class="h3">Misión</h2><p>Administrar edificios residenciales con organización, transparencia y seguimiento, acompañando a juntas y propietarios para que cada comunidad funcione mejor.</p></article>
    <article class="mv-card" data-reveal style="--d:80ms">${icon('eye')}<h2 class="h3">Visión</h2><p>Ser una administradora de referencia en Lima, reconocida por una gestión eficaz y transparente y por hacer de la convivencia un placer.</p></article>
    <p class="review-note"><span class="is-pending">Redacción referencial por validar con Gestión Vertical.</span></p>
  </div>
</section>

<section class="section section--paper">
  <div class="container">
    ${sectionHead({ eyebrow: 'Historia', title: 'Nuestra trayectoria', lead: 'Los hitos de Gestión Vertical se publicarán aquí una vez validados.' })}
    <ol class="timeline">
      ${['Fundación', 'Primeros edificios', 'Crecimiento del equipo', 'Hoy'].map((t, i) => `<li class="timeline-item" data-reveal style="--d:${i * 70}ms"><span class="timeline-year is-pending">Año por confirmar</span><h3>${t}</h3><p class="is-pending">Contenido en preparación.</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section">
  <div class="container philosophy">
    <div class="philosophy-media" data-reveal>${img(images.technician, { w: 900, h: 1000, sizes: '(min-width: 900px) 40vw, 100vw' })}${refTag(images.technician)}</div>
    <div data-reveal>
      <p class="eyebrow">Filosofía de gestión</p>
      <blockquote class="quote">“Gestionar no es solo resolver. Es organizar para que las cosas funcionen.”</blockquote>
      <p class="section-lead">Creemos que un edificio necesita más que respuestas improvisadas. Necesita anticipación, coordinación y claridad.</p>
      <div class="approach-list">
        <div>${icon('layers')}<div><h3>Anticipar</h3><p>Organizar y priorizar las necesidades antes de que se conviertan en emergencias.</p></div></div>
        <div>${icon('users')}<div><h3>Coordinar</h3><p>Articular junta, residentes, proveedores y equipo técnico.</p></div></div>
        <div>${icon('refresh')}<div><h3>Dar seguimiento</h3><p>Acompañar cada tema hasta su cierre y comunicar su estado.</p></div></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--navy">
  <div class="container">
    ${sectionHead({ eyebrow: 'Valores', title: 'Lo que guía nuestro trabajo', light: true })}
    <div class="values">${values.map((v, i) => `<div class="value" data-reveal style="--d:${i * 60}ms">${icon(v.icon)}<h3>${v.title}</h3><p>${v.text}</p></div>`).join('')}</div>
  </div>
</section>

<section class="section section--paper">
  <div class="container">
    ${sectionHead({ eyebrow: 'Cómo trabajamos', title: 'De la primera conversación al seguimiento diario', lead: 'Un camino claro para que tu junta sepa qué esperar en cada etapa.', center: true })}
    ${howWeWork()}
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrow: 'Diferenciadores', title: 'Por qué las juntas trabajan con nosotros', center: true })}
    <div class="diff-grid">${differentiators.map((d, i) => `<div class="diff-item" data-reveal style="--d:${i * 70}ms"><span class="diff-icon">${icon(d.icon)}</span><h3>${d.title}</h3><p>${d.text}</p></div>`).join('')}</div>
  </div>
</section>

${ctaBand({
  eyebrow: 'Conversemos',
  title: '¿Quieres conocer cómo trabajaríamos en tu edificio?',
  image: images.coast,
  actions: `${btn('Solicitar una propuesta', site.landingPath, 'light')} ${waBtn('WhatsApp')}`,
})}
`;
  return layout({
    path: '/nosotros/',
    title: 'Nosotros',
    description: 'Gestión Vertical es una empresa peruana dedicada a la administración y gestión de edificios residenciales en Lima. Conoce nuestra filosofía, enfoque y valores.',
    body,
    ogImage: images.aboutHero.src,
    jsonld: [crumbsJsonLd(crumbs)],
  });
}
