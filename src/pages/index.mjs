import { site } from '../data/site.mjs';
import { buildings } from '../data/buildings.mjs';
import { articles } from '../data/knowledge.mjs';
import home from './home.mjs';
import landing from './landing.mjs';
import servicesPage from './services.mjs';
import { buildingsIndex, buildingDetail } from './buildings.mjs';
import teamPage from './team.mjs';
import aboutPage from './about.mjs';
import { knowledgeIndex, articlePage } from './knowledge.mjs';
import claimsPage from './claims.mjs';
import { contactPage, notFoundPage } from './contact.mjs';

/** Lista de rutas → generador de HTML. */
export function routes() {
  return [
    ['/', home],
    [site.landingPath, landing],
    ['/servicios/', servicesPage],
    ['/edificios/', buildingsIndex],
    ...buildings.map((b) => [`/edificios/${b.slug}/`, () => buildingDetail(b)]),
    ['/equipo/', teamPage],
    ['/nosotros/', aboutPage],
    ['/conocimiento/', knowledgeIndex],
    ...articles.filter((a) => a.body).map((a) => [`/conocimiento/${a.slug}/`, () => articlePage(a)]),
    ['/contacto/', contactPage],
    [site.claimsPath, claimsPage],
    ['/404', notFoundPage],
  ];
}
