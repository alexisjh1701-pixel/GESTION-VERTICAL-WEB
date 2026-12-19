import { site, waLink } from '../data/site.mjs';
import { images } from '../data/images.mjs';
import { layout, esc } from '../lib/layout.mjs';
import { icon, whatsappIcon } from '../lib/icons.mjs';
import { pageHero, leadForm, btn, crumbsJsonLd } from '../lib/components.mjs';

export function contactPage() {
  const crumbs = [{ label: 'Inicio', href: '/' }, { label: 'Contacto', href: '/contacto/' }];
  const pending = '<span class="is-pending">Por confirmar</span>';
  const body = `
${pageHero({
  crumbs,
  image: images.contactHero,
  eyebrow: 'Contacto',
  title: 'Conversemos sobre tu edificio',
  lead: 'Escríbenos para solicitar una propuesta, resolver una consulta o coordinar una reunión con tu junta.',
})}

<section class="section section--paper">
  <div class="container contact-layout">
    <div class="contact-info" data-reveal>
      <h2 class="h3">Canales de contacto</h2>
      <ul class="contact-list">
        <li><a class="contact-item contact-item--wa" href="${waLink()}" target="_blank" rel="noopener">${whatsappIcon}<span><strong>WhatsApp</strong>${site.whatsapp.display}</span>${icon('arrow-up-right')}</a></li>
        <li><div class="contact-item">${icon('mail')}<span><strong>Correo</strong>${site.email ? `<a href="mailto:${site.email}">${site.email}</a>` : pending}</span></div></li>
        ${site.phone ? `<li><a class="contact-item" href="tel:${site.phone.replace(/\s/g, '')}">${icon('phone')}<span><strong>Teléfono</strong>${esc(site.phone)}</span></a></li>` : ''}
        <li><div class="contact-item">${icon('pin')}<span><strong>Ubicación</strong>${site.address ? esc(site.address) : site.city}</span></div></li>
        <li><div class="contact-item">${icon('clock')}<span><strong>Horario de atención</strong>${site.hours ? esc(site.hours) : pending}</span></div></li>
      </ul>
      <div class="eval-card">
        <p class="eyebrow eyebrow--light">Para juntas de propietarios</p>
        <h3>¿Están evaluando cambiar de administración?</h3>
        <p>Solicita una evaluación de tu edificio y recibe una propuesta adaptada a tu comunidad.</p>
        ${btn('Solicitar evaluación', site.landingPath + '#evaluacion', 'light')}
      </div>
    </div>
    <div class="form-card" data-reveal>
      <h2 class="h3">Escríbenos</h2>
      <p class="form-intro">Completa tus datos y continuaremos la conversación por WhatsApp.</p>
      ${leadForm({ variant: 'contact', id: 'form-contacto' })}
    </div>
  </div>
</section>
`;
  return layout({
    path: '/contacto/',
    title: 'Contacto',
    description: 'Contacta a Gestión Vertical por WhatsApp o mediante el formulario. Solicita una propuesta de administración para tu edificio en Lima.',
    body,
    jsonld: [crumbsJsonLd(crumbs)],
  });
}

export function notFoundPage() {
  const body = `
<section class="section notfound">
  <div class="container container--narrow">
    <p class="eyebrow">Error 404</p>
    <h1>No encontramos esta página</h1>
    <p class="lead">Es posible que el enlace haya cambiado. Puedes volver al inicio o explorar nuestras secciones.</p>
    <div class="actions">${btn('Ir al inicio', '/', 'primary')} ${btn('Ver servicios', '/servicios/', 'ghost')}</div>
  </div>
</section>`;
  return layout({ path: '/404', title: 'Página no encontrada', description: 'La página que buscas no existe.', body, noindex: true });
}
