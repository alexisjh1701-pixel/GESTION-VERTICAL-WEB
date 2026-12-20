import { site, waLink } from '../data/site.mjs';
import { services } from '../data/services.mjs';
import { icon, whatsappIcon, logoSvg } from './icons.mjs';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const isActive = (href, path) => (href === '/' ? path === '/' : path.startsWith(href));

function header(path, { landing }) {
  if (landing) {
    return `<header class="site-header site-header--landing">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="Gestión Vertical — ir al inicio">${logoSvg}</a>
    <div class="header-actions">
      <a class="header-wa" href="${waLink()}" target="_blank" rel="noopener">${whatsappIcon}<span>${site.whatsapp.display}</span></a>
      <a class="btn btn--primary btn--sm" href="#evaluacion">Solicitar evaluación</a>
    </div>
  </div>
</header>`;
  }
  const items = site.nav
    .map((n) => `<li><a href="${n.href}"${isActive(n.href, path) ? ' aria-current="page"' : ''}>${n.label}</a></li>`)
    .join('');
  return `<header class="site-header" data-header>
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="Gestión Vertical — ir al inicio">${logoSvg}</a>
    <nav class="main-nav" id="main-nav" aria-label="Navegación principal">
      <ul>${items}</ul>
      <a class="btn btn--primary btn--sm nav-cta" href="/contacto/"${path.startsWith('/contacto') ? ' aria-current="page"' : ''}>Contacto ${icon('arrow-up-right')}</a>
      <p class="nav-mobile-foot">¿Buscas administración para tu edificio?<br><a href="${site.landingPath}">Conoce nuestra propuesta para juntas →</a></p>
    </nav>
    <button class="nav-toggle" type="button" aria-controls="main-nav" aria-expanded="false" aria-label="Abrir menú">
      <span class="nav-toggle-open">${icon('menu')}</span><span class="nav-toggle-close">${icon('close')}</span>
    </button>
  </div>
</header>`;
}

function footer() {
  const social = site.social
    .map((s) =>
      s.url
        ? `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}">${icon(s.icon)}</a>`
        : `<span class="is-pending" title="${s.label}: pendiente de configurar" aria-label="${s.label} (pendiente)">${icon(s.icon)}</span>`,
    )
    .join('');
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-brand">
        <a class="brand brand--light" href="/" aria-label="Gestión Vertical — inicio">${logoSvg}</a>
        <p>Administración y gestión de edificios residenciales en ${site.city}.</p>
        <div class="footer-social">${social}</div>
      </div>
      <div class="footer-col">
        <h2 class="footer-title">Empresa</h2>
        <ul>
          <li><a href="/nosotros/">Nosotros</a></li>
          <li><a href="/equipo/">Nuestro equipo</a></li>
          <li><a href="/edificios/">Edificios que gestionamos</a></li>
          <li><a href="/conocimiento/">Conocimiento</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h2 class="footer-title">Servicios</h2>
        <ul>${services.map((s) => `<li><a href="/servicios/#${s.slug}">${s.name}</a></li>`).join('')}</ul>
      </div>
      <div class="footer-col">
        <h2 class="footer-title">Contacto</h2>
        <ul class="footer-contact">
          <li><a href="${waLink()}" target="_blank" rel="noopener">${whatsappIcon} ${site.whatsapp.display}</a></li>
          <li>${icon('mail')} ${site.email ? `<a href="mailto:${site.email}">${site.email}</a>` : '<span class="is-pending">Correo por confirmar</span>'}</li>
          <li>${icon('pin')} ${site.address ? esc(site.address) : site.city}</li>
          <li>${icon('clock')} ${site.hours.map(esc).join(' · ')}</li>
        </ul>
        <a class="claims-link" href="${site.claimsPath}"><img src="/assets/img/libro-reclamaciones.svg" alt="Libro de Reclamaciones Virtual" width="110" height="84" loading="lazy"></a>
        <a class="footer-landing" href="${site.landingPath}">¿Tu junta busca administración? ${icon('arrow-right')}</a>
      </div>
    </div>
    <div class="footer-bottom">
      <small>© ${new Date().getFullYear()} ${site.name}. Todos los derechos reservados.</small>
      <small>Fotografías referenciales hasta su reemplazo por imágenes propias.</small>
    </div>
  </div>
</footer>`;
}

function waFloat() {
  return `<a class="wa-float" href="${waLink()}" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">
  <span class="wa-float-label">¿Conversamos?</span>
  <span class="wa-float-btn">${whatsappIcon}</span>
</a>`;
}

function orgJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    description: site.tagline,
    areaServed: { '@type': 'City', name: 'Lima' },
    ...(site.siteUrl ? { url: site.siteUrl, logo: `${site.siteUrl}/assets/img/favicon.svg` } : {}),
    ...(site.email ? { email: site.email } : {}),
    contactPoint: { '@type': 'ContactPoint', telephone: `+${site.whatsapp.number}`, contactType: 'customer service', areaServed: 'PE', availableLanguage: 'es' },
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

/**
 * Plantilla base de todas las páginas.
 * title: título SEO sin marca · description: meta description · path: ruta canónica
 */
const BUILD_ID = Date.now().toString(36);

export function layout({ path, title, description, body, landing = false, ogImage, jsonld = [], noindex = false, bodyClass = '' }) {
  const fullTitle = path === '/' ? `${site.name} | ${title}` : `${title} | ${site.name}`;
  const canonical = site.siteUrl ? `${site.siteUrl}${path}` : null;
  const og = ogImage ? `${ogImage}?auto=format&fit=crop&w=1200&h=630&q=70` : null;
  return `<!DOCTYPE html>
<html lang="es-PE">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
${noindex || !process.env.INDEXABLE ? '<meta name="robots" content="noindex">' : ''}
${canonical ? `<link rel="canonical" href="${canonical}">` : ''}
<meta property="og:type" content="website">
<meta property="og:locale" content="es_PE">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
${canonical ? `<meta property="og:url" content="${canonical}">` : ''}
${og ? `<meta property="og:image" content="${og}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b2236">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/site.css?v=${BUILD_ID}">
${orgJsonLd()}
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
<script>document.documentElement.classList.add('js')</script>
</head>
<body class="${bodyClass}">
<a class="skip-link" href="#contenido">Saltar al contenido</a>
${header(path, { landing })}
<main id="contenido">
${body}
</main>
${footer()}
${waFloat()}
<script src="/assets/js/site.js?v=${BUILD_ID}" defer></script>
</body>
</html>`;
}
