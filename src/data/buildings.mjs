// ─────────────────────────────────────────────────────────────
// EDIFICIOS QUE GESTIONAMOS
// No inventar datos. Dejar en null lo que no esté confirmado.
// Cada edificio genera su ficha en /edificios/<slug>/
// Para agregar un edificio: copia un bloque y cambia slug, nombre y foto.
// ─────────────────────────────────────────────────────────────

const unsplash = (id) => `https://images.unsplash.com/photo-${id}`;

export const buildings = [
  {
    slug: 'nova',
    name: 'NOVA',
    district: null, // PENDIENTE
    description: null, // PENDIENTE
    featured: true,
    photo: { src: unsplash('1668999814761-15afcc042e72'), alt: 'Fachada de edificio residencial con balcones de vidrio', referential: true },
  },
  {
    slug: 'nuevo-rancho',
    name: 'NUEVO RANCHO',
    district: null,
    description: null,
    featured: true,
    photo: { src: unsplash('1624204386084-dd8c05e32226'), alt: 'Edificio residencial de varios pisos al atardecer', referential: true },
  },
  {
    slug: 'lux',
    name: 'LUX',
    district: null,
    description: null,
    featured: true,
    photo: { src: unsplash('1762172453959-38ab954a7aa4'), alt: 'Torre residencial de fachada blanca', referential: true },
  },
  {
    slug: 'iconik',
    name: 'ICONIK',
    district: null,
    description: null,
    featured: true,
    photo: { src: unsplash('1718926702618-ad8a2fbccec1'), alt: 'Detalle de fachada de edificio con terrazas', referential: true },
  },
  {
    slug: 'jardines-de-santa-beatriz',
    name: 'JARDINES DE SANTA BEATRIZ',
    district: null,
    description: null,
    featured: false,
    photo: { src: unsplash('1784853879843-f3c5aacf2569'), alt: 'Edificio residencial contemporáneo con balcones', referential: true },
  },
  {
    slug: 'quarzo',
    name: 'QUARZO',
    district: null,
    description: null,
    featured: true,
    photo: { src: unsplash('1760235674447-fe0cc115b697'), alt: 'Fachada de edificio residencial con balcones', referential: true },
  },
  {
    slug: 'camacho',
    name: 'CAMACHO',
    district: null,
    description: null,
    featured: false,
    photo: { src: unsplash('1580216643062-cf460548a66a'), alt: 'Edificios residenciales de mediana altura', referential: true },
  },
];
