import { images } from './images.mjs';

// ─────────────────────────────────────────────────────────────
// SERVICIOS: las tres modalidades publicadas en gestionvertical.com
// (Preferente, Intermedio y Gestor). PENDIENTE: validar el alcance con Gestión Vertical.
// Las fotos son referenciales de Lima (ver images.mjs).
// ─────────────────────────────────────────────────────────────

export const services = [
  {
    slug: 'preferente',
    name: 'Preferente',
    icon: 'chat',
    summary: 'Gestión virtual, ideal para edificios pequeños.',
    description: 'Una administración 100% virtual para comunidades pequeñas que quieren orden y claridad sin visitas presenciales.',
    includes: ['Atención 100% virtual', 'Gestión de pagos online', 'Soporte por email y chat', 'Reportes mensuales'],
    audience: 'Edificios pequeños',
    photo: images.planPreferente,
  },
  {
    slug: 'intermedio',
    name: 'Intermedio',
    icon: 'activity',
    summary: 'Servicio semipresencial para edificios medianos.',
    description: 'Combina la atención virtual con visitas programadas al edificio y seguimiento de mantenimiento.',
    includes: ['Atención semipresencial', 'Visitas programadas', 'Soporte prioritario', 'Gestión de mantenimiento'],
    audience: 'Edificios medianos',
    photo: images.planIntermedio,
  },
  {
    slug: 'gestor',
    name: 'Gestor',
    icon: 'building',
    summary: 'Servicio completo para edificios grandes.',
    description: 'Atención presencial con un gestor dedicado al edificio y soluciones a la medida de la comunidad.',
    includes: ['Atención presencial', 'Gestor dedicado', 'Servicio 24/7', 'Soluciones personalizadas'],
    audience: 'Edificios grandes',
    photo: images.planGestor,
  },
];

// Diferenciadores: forma de trabajar (textos breves, sin cifras no confirmadas).
export const differentiators = [
  { icon: 'refresh', title: 'Seguimiento hasta el cierre', text: 'Cada incidencia se registra, se coordina y se acompaña hasta resolverse.' },
  { icon: 'users', title: 'Un equipo con áreas definidas', text: 'Gestión de edificios, coordinación, pagos, contabilidad, área técnica y recursos humanos.' },
  { icon: 'eye', title: 'Información clara para la junta', text: 'La junta sabe qué ocurre, qué se está coordinando y cuáles son las prioridades.' },
  { icon: 'layers', title: 'Organización y herramientas', text: 'Procesos, coordinación y tecnología al servicio de cada comunidad.' },
];
