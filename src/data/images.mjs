// ─────────────────────────────────────────────────────────────
// CATÁLOGO CENTRAL DE IMÁGENES
// Todas las fotografías actuales son REFERENCIALES (Unsplash).
// Para reemplazar: cambia `src` por una ruta local (p. ej. '/assets/img/nova.jpg')
// y pon `referential: false` cuando sea una foto real y autorizada.
// ─────────────────────────────────────────────────────────────

const unsplash = (id) => `https://images.unsplash.com/photo-${id}`;

export const images = {
  homeHero: {
    src: unsplash('1534655610770-dd69616f05ff'),
    alt: 'Edificios residenciales con balcones y palmeras frente al mar',
    referential: true,
  },
  homeIntro: {
    src: unsplash('1577587230708-187fdbef4d91'),
    alt: 'Vista de los acantilados de Miraflores con edificios residenciales junto al mar',
    referential: true,
  },
  landingHero: {
    src: unsplash('1531968455001-5c5272a41129'),
    alt: 'Edificios residenciales sobre los acantilados de la Costa Verde de Lima al atardecer',
    referential: true,
  },
  aboutHero: {
    src: unsplash('1730063527029-74df8363fd76'),
    alt: 'Vista panorámica de edificios residenciales y parques en Lima',
    referential: true,
  },
  contactHero: {
    src: unsplash('1508958383502-e896de017167'),
    alt: 'Vista de edificios de Lima hacia el océano Pacífico',
    referential: true,
  },
  coast: {
    src: unsplash('1611874452432-3a267c766bfc'),
    alt: 'Edificios en el borde de los acantilados de la Costa Verde',
    referential: true,
  },
  planPreferente: {
    src: '/assets/img/servicios/preferente.webp',
    alt: 'Edificio residencial de departamentos de 10 pisos con terrazas y jardines',
    referential: true,
  },
  planIntermedio: {
    src: '/assets/img/servicios/intermedio.webp',
    alt: 'Torre residencial alta de departamentos con balcones en Lima',
    referential: true,
  },
  planGestor: {
    src: '/assets/img/servicios/gestor.webp',
    alt: 'Edificio residencial de gran altura con varias torres',
    referential: true,
  },
  electrical: {
    src: unsplash('1544724569-5f546fd6f2b5'),
    alt: 'Tablero eléctrico con interruptores termomagnéticos',
    referential: true,
  },
  technician: {
    src: unsplash('1660330589693-99889d60181e'),
    alt: 'Técnico revisando un tablero eléctrico',
    referential: true,
  },
  lobby: {
    src: unsplash('1686100509987-031f037c3bdd'),
    alt: 'Lobby de un edificio residencial',
    referential: true,
  },
};

/** Genera atributos src/srcset optimizados (Unsplash) o devuelve la ruta local tal cual. */
export function imgAttrs(image, { w = 1200, h, sizes = '100vw' } = {}) {
  if (!image.src.startsWith('https://images.unsplash.com')) {
    return `src="${image.src}"`;
  }
  const ratio = h ? h / w : null;
  const url = (width) =>
    `${image.src}?auto=format&fit=crop&q=72&w=${width}${ratio ? `&h=${Math.round(width * ratio)}` : ''}`;
  const widths = [480, 800, 1200, 1600, 2000].filter((x) => x <= Math.max(w, 480) * 1.7);
  return `src="${url(w)}" srcset="${widths.map((x) => `${url(x)} ${x}w`).join(', ')}" sizes="${sizes}"`;
}
