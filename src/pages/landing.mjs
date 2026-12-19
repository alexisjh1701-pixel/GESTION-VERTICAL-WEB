import { site } from '../data/site.mjs';
import { images } from '../data/images.mjs';
import { services } from '../data/services.mjs';
import { buildings } from '../data/buildings.mjs';
import { teamAreas, teamCount } from '../data/team.mjs';
import { layout } from '../lib/layout.mjs';
import { icon } from '../lib/icons.mjs';
import { img, refTag, sectionHead, btn, waBtn, leadForm, avatar } from '../lib/components.mjs';

const problems = [
  { icon: 'droplet', title: 'Interrupciones de servicios', text: 'Agua, bombas o equipos que fallan una y otra vez.' },
  { icon: 'wrench', title: 'Problemas de mantenimiento', text: 'Trabajos que solo se atienden cuando algo ya falló.' },
  { icon: 'refresh', title: 'Falta de seguimiento', text: 'Temas que se reportan, pero nadie confirma si se resolvieron.' },
  { icon: 'truck', title: 'Proveedores que no cumplen', text: 'Retrasos, trabajos a medias y nadie que los supervise.' },
  { icon: 'chat', title: 'Comunicación deficiente', text: 'Mensajes que se pierden y residentes que no saben qué pasa.' },
  { icon: 'file', title: 'Información poco clara', text: 'La junta no tiene una visión clara de la gestión.' },
  { icon: 'alert', title: 'Incidencias sin resolver', text: 'Pendientes que se acumulan mes a mes.' },
  { icon: 'layers', title: 'Desorganización', text: 'Sin procesos, sin prioridades y sin responsables claros.' },
];

const steps = [
  { title: 'Conversamos', text: 'Escuchamos a la junta y entendemos la situación actual del edificio.' },
  { title: 'Evaluamos', text: 'Revisamos las principales necesidades y prioridades de la comunidad.' },
  { title: 'Proponemos', text: 'Presentamos una propuesta de gestión adaptada a tu edificio.' },
  { title: 'Gestionamos', text: 'Iniciamos la gestión con seguimiento y comunicación constante.' },
];

export default function landing() {
  const body = `
<section class="lp-hero">
  <div class="lp-hero-media">${img(images.landingHero, { w: 2000, eager: true })}${refTag(images.landingHero, 'ref-tag--hero')}</div>
  <div class="container lp-hero-inner">
    <div class="lp-hero-copy">
      <p class="eyebrow eyebrow--light"><span class="dot"></span> Para juntas y propietarios en Lima</p>
      <h1>¿Los problemas del edificio ya se volvieron parte de la rutina?</h1>
      <p class="hero-lead">Cuando las incidencias se acumulan y nadie hace seguimiento, toda la comunidad lo siente. Hay una forma más organizada de administrar tu edificio.</p>
      <div class="actions">
        ${btn('Solicitar una evaluación', '#evaluacion', 'light')}
        ${waBtn('Conversar por WhatsApp', 'Hola, somos una junta y queremos conocer la propuesta de Gestión Vertical para nuestro edificio.')}
      </div>
    </div>
  </div>
</section>

<section class="section section--paper">
  <div class="container">
    ${sectionHead({ eyebrow: '¿Te suena familiar?', title: 'Lo cotidiano no debería convertirse en un problema permanente', lead: 'Estas son algunas de las situaciones que más nos comentan las juntas que buscan una nueva administración.', center: true })}
    <div class="problem-grid">${problems
      .map((p, i) => `<div class="problem-card" data-reveal style="--d:${(i % 4) * 60}ms"><span class="problem-icon">${icon(p.icon)}</span><h3>${p.title}</h3><p>${p.text}</p></div>`)
      .join('')}</div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div data-reveal>
      <p class="eyebrow">Por qué importa</p>
      <h2>Una buena gestión se nota en la tranquilidad de la comunidad</h2>
    </div>
    <div class="why-list" data-reveal>
      <div class="why-item"><span>01</span><div><h3>Protege el patrimonio común</h3><p>Instalaciones bien mantenidas funcionan mejor y generan menos gastos imprevistos.</p></div></div>
      <div class="why-item"><span>02</span><div><h3>Mejora la convivencia</h3><p>Cuando la información fluye y los problemas se atienden, disminuyen los conflictos entre vecinos.</p></div></div>
      <div class="why-item"><span>03</span><div><h3>Le da claridad a la junta</h3><p>La junta puede tomar decisiones con información, en lugar de reaccionar a las emergencias.</p></div></div>
    </div>
  </div>
</section>

<section class="section section--navy">
  <div class="container">
    ${sectionHead({ eyebrow: 'Nuestra propuesta', title: 'Gestión Vertical: organización, seguimiento y personas comprometidas', lead: 'Trabajamos junto a las juntas para coordinar las necesidades del edificio, ordenar la información y hacer seguimiento hasta que cada tema se resuelva.', light: true })}
    <div class="pillars">
      <div class="pillar" data-reveal>${icon('layers')}<h3>Organización</h3><p>Procesos claros y prioridades definidas para cada edificio.</p></div>
      <div class="pillar" data-reveal style="--d:60ms">${icon('refresh')}<h3>Seguimiento</h3><p>Cada incidencia se acompaña hasta su cierre.</p></div>
      <div class="pillar" data-reveal style="--d:120ms">${icon('chat')}<h3>Comunicación</h3><p>Canales de atención con la junta, propietarios y residentes.</p></div>
      <div class="pillar" data-reveal style="--d:180ms">${icon('users')}<h3>Equipo</h3><p>Gestión, coordinación, finanzas y área técnica trabajando juntos.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrow: 'Cómo trabajamos', title: 'Un proceso simple para empezar', center: true })}
    <ol class="steps">${steps
      .map((s, i) => `<li class="step" data-reveal style="--d:${i * 80}ms"><span class="step-num">${String(i + 1).padStart(2, '0')}</span><h3>${s.title}</h3><p>${s.text}</p></li>`)
      .join('')}</ol>
  </div>
</section>

<section class="section section--paper">
  <div class="container">
    ${sectionHead({ eyebrow: 'Servicios', title: 'Todo lo que tu edificio necesita, coordinado', action: btn('Ver detalle de servicios', '/servicios/', 'ghost') })}
    <div class="lp-services">${services
      .map((s) => `<a class="lp-service" href="/servicios/#${s.slug}" data-reveal>${icon(s.icon)}<div><h3>${s.name}</h3><p>${s.summary}</p></div></a>`)
      .join('')}</div>
  </div>
</section>

<section class="section">
  <div class="container lp-proof">
    <div class="lp-proof-team" data-reveal>
      <p class="eyebrow">Equipo</p>
      <h2>${teamCount} personas detrás de cada gestión</h2>
      <p class="section-lead">Un equipo organizado por áreas: ${teamAreas.map((a) => a.name.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' y $1')}.</p>
      <div class="avatar-stack avatar-stack--light">${teamAreas.flatMap((a) => a.members).slice(0, 9).map((p) => avatar(p, 'avatar--sm')).join('')}</div>
      ${btn('Conocer al equipo', '/equipo/', 'text')}
    </div>
    <div class="lp-proof-buildings" data-reveal>
      <p class="eyebrow">Edificios que gestionamos</p>
      <ul class="building-names">${buildings.map((b) => `<li><a href="/edificios/${b.slug}/">${icon('building')} ${b.name}</a></li>`).join('')}<li class="muted">y otros edificios en Lima</li></ul>
    </div>
  </div>
</section>

<section class="section section--form" id="evaluacion">
  <div class="container form-layout">
    <div class="form-copy" data-reveal>
      <p class="eyebrow">Solicita una evaluación</p>
      <h2>Cuéntanos sobre tu edificio</h2>
      <p class="section-lead">Completa el formulario y nuestro equipo se comunicará contigo para conocer la situación de tu comunidad y preparar una propuesta.</p>
      <ul class="check-list">
        <li>${icon('check')} Sin compromiso</li>
        <li>${icon('check')} Respuesta por WhatsApp o correo</li>
        <li>${icon('check')} Una propuesta adaptada a tu edificio</li>
      </ul>
      <div class="form-alt">
        <p>¿Prefieres escribirnos directamente?</p>
        ${waBtn(`WhatsApp ${site.whatsapp.display}`, 'Hola, quisiera solicitar una evaluación para la administración de nuestro edificio.', 'wa')}
      </div>
    </div>
    <div class="form-card" data-reveal>${leadForm({ variant: 'landing', id: 'form-evaluacion' })}</div>
  </div>
</section>

<section class="cta-final">
  <div class="container cta-final-inner" data-reveal>
    <h2>Tu edificio puede funcionar mejor.</h2>
    <p>Da el primer paso: conversemos sobre tu comunidad.</p>
    <div class="actions actions--center">${btn('Solicitar evaluación', '#evaluacion', 'primary')} ${waBtn('Escribir por WhatsApp')}</div>
  </div>
</section>
`;

  return layout({
    path: site.landingPath,
    title: 'Administración de edificios en Lima para juntas y propietarios',
    description: '¿Tu junta busca una nueva administración? Gestión Vertical organiza, da seguimiento y comunica. Solicita una evaluación para tu edificio en Lima.',
    body,
    landing: true,
    ogImage: images.landingHero.src,
    bodyClass: 'page-landing',
  });
}
