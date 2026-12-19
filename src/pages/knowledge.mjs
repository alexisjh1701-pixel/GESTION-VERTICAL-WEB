import { site } from '../data/site.mjs';
import { categories, articles, categoryName } from '../data/knowledge.mjs';
import { layout, esc } from '../lib/layout.mjs';
import { icon } from '../lib/icons.mjs';
import { pageHero, articleCard, btn, waBtn, crumbsJsonLd, breadcrumbs } from '../lib/components.mjs';

export function knowledgeIndex() {
  const crumbs = [{ label: 'Inicio', href: '/' }, { label: 'Conocimiento', href: '/conocimiento/' }];
  const live = articles.filter((a) => a.body);
  const [featured, ...rest] = live;
  const soon = articles.filter((a) => !a.body);
  const used = new Set(articles.map((a) => a.category));

  const body = `
${pageHero({
  crumbs,
  eyebrow: 'Conocimiento',
  title: 'Guías y consejos para propietarios y juntas',
  lead: 'Información práctica sobre administración, mantenimiento, cuotas, proveedores y convivencia en edificios residenciales.',
})}

<section class="section section--tight section--paper">
  <div class="container">
    <div class="chips" role="group" aria-label="Filtrar por categoría" data-filter>
      <button type="button" class="chip is-active" data-filter-value="all">Todos</button>
      ${categories.filter((c) => used.has(c.slug)).map((c) => `<button type="button" class="chip" data-filter-value="${c.slug}">${c.name}</button>`).join('')}
    </div>

    ${featured ? `<a class="article-featured" href="/conocimiento/${featured.slug}/" data-category="${featured.category}" data-reveal>
      <div class="article-featured-art">${icon('book')}</div>
      <div class="article-featured-body">
        <p class="article-card-cat">${categoryName(featured.category)} · Destacado</p>
        <h2>${esc(featured.title)}</h2>
        <p>${esc(featured.description)}</p>
        <span class="link-arrow">Leer artículo ${icon('arrow-right')}</span>
      </div>
    </a>` : ''}

    <div class="article-grid" data-filter-list>
      ${[...rest, ...soon].map((a, i) => articleCard(a, i)).join('')}
    </div>
    <p class="filter-empty" hidden>Pronto publicaremos contenido en esta categoría.</p>
  </div>
</section>

<section class="section section--tight">
  <div class="container">
    <h2 class="h3">Temas que abordaremos</h2>
    <ul class="topic-cloud">${categories.map((c) => `<li>${c.name}</li>`).join('')}</ul>
  </div>
</section>

<section class="section section--tight">
  <div class="container ask-box" data-reveal>
    <div>${icon('chat')}<div><h2 class="h3">¿Tienes una consulta sobre tu edificio?</h2><p>Escríbenos y te orientamos.</p></div></div>
    <div class="actions">${btn('Contacto', '/contacto/', 'primary')} ${waBtn('WhatsApp')}</div>
  </div>
</section>
`;
  return layout({
    path: '/conocimiento/',
    title: 'Conocimiento: guías para juntas y propietarios',
    description: 'Artículos y guías sobre administración de edificios, mantenimiento, cuotas de mantenimiento, morosidad, proveedores y convivencia en Lima.',
    body,
    jsonld: [crumbsJsonLd(crumbs)],
  });
}

export function articlePage(a) {
  const path = `/conocimiento/${a.slug}/`;
  const crumbs = [{ label: 'Inicio', href: '/' }, { label: 'Conocimiento', href: '/conocimiento/' }, { label: a.title, href: path }];
  const related = articles.filter((x) => x.slug !== a.slug && x.body).slice(0, 2);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    inLanguage: 'es-PE',
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name },
    ...(site.siteUrl ? { mainEntityOfPage: site.siteUrl + path } : {}),
  };

  const body = `
<article class="article">
  <header class="article-head">
    <div class="container container--narrow">
      ${breadcrumbs(crumbs)}
      <p class="eyebrow">${categoryName(a.category)}</p>
      <h1>${esc(a.title)}</h1>
      <p class="lead">${esc(a.description)}</p>
      <p class="article-meta">${icon('clock')} ${a.readingTime} min de lectura · Equipo Gestión Vertical ${a.draft ? '<span class="badge">En revisión</span>' : ''}</p>
    </div>
  </header>
  <div class="container article-layout">
    <div class="prose">${a.body}</div>
    <aside class="article-aside">
      <div class="aside-card">
        <h2 class="h4">¿Tu edificio necesita apoyo?</h2>
        <p>Conversemos sobre la situación de tu comunidad.</p>
        ${btn('Solicitar evaluación', site.landingPath, 'primary', { cls: 'btn--block' })}
        ${waBtn('WhatsApp')}
      </div>
    </aside>
  </div>
</article>

${related.length ? `<section class="section section--paper section--tight">
  <div class="container">
    <h2 class="h3">Sigue leyendo</h2>
    <div class="article-grid article-grid--2">${related.map((r, i) => articleCard(r, i)).join('')}</div>
  </div>
</section>` : ''}
`;
  return layout({ path, title: a.title, description: a.description, body, jsonld: [ld, crumbsJsonLd(crumbs)] });
}
