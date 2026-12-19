import { site } from '../data/site.mjs';
import { layout } from '../lib/layout.mjs';
import { pageHero, claimsForm, crumbsJsonLd } from '../lib/components.mjs';

export default function claimsPage() {
  const crumbs = [{ label: 'Inicio', href: '/' }, { label: 'Libro de Reclamaciones', href: site.claimsPath }];
  const body = `
${pageHero({ crumbs, eyebrow: 'Libro de Reclamaciones Virtual', title: 'Registra tu reclamo o queja', lead: 'Completa el formulario y nos pondremos en contacto contigo para atender tu solicitud.' })}
<section class="section section--paper">
  <div class="container container--narrow">
    <div class="form-card" data-reveal>
      <h2 class="h3">Formulario de reclamación</h2>
      ${claimsForm()}
      <p class="review-note"><span class="is-pending">Pendiente:</span> conectar el registro a un sistema que guarde las constancias y valide los plazos de atención exigidos por la normativa.</p>
    </div>
  </div>
</section>`;
  return layout({ path: site.claimsPath, title: 'Libro de Reclamaciones Virtual', description: 'Registra un reclamo o queja sobre los servicios de Gestión Vertical.', body, jsonld: [crumbsJsonLd(crumbs)] });
}
