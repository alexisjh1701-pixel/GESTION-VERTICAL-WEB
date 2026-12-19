// ─────────────────────────────────────────────────────────────
// CONFIGURACIÓN GENERAL DEL SITIO
// Todo dato marcado como PENDIENTE debe confirmarse con Gestión Vertical
// antes del lanzamiento público.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Gestión Vertical',
  tagline: 'Administración de edificios residenciales en Lima',
  city: 'Lima, Perú',

  // PENDIENTE: dominio definitivo. Se usa para canonical, Open Graph y sitemap.
  // Puede definirse también con la variable de entorno SITE_URL en Vercel.
  siteUrl: (process.env.SITE_URL || '').replace(/\/$/, ''),

  whatsapp: {
    // Número tomado de la beta anterior (basado en la web actual).
    // PENDIENTE: confirmar que es el número comercial oficial.
    number: '51924986576',
    display: '+51 924 986 576',
    defaultMessage: 'Hola, quisiera información sobre la administración de mi edificio.',
  },

  // PENDIENTE: completar. Si queda vacío, la web muestra "Por confirmar".
  // Datos tomados de gestionvertical.com (compartidos por el cliente).
  // PENDIENTE: confirmar la dirección (aparece como 'Av. Javier Prado Este 1234', posible dato de ejemplo).
  email: 'comercial@gestionvertical.com',
  phone: '+51 924 986 576',
  address: 'Av. Javier Prado Este 1234, San Isidro, Lima',
  hours: ['Lunes a Viernes: 9:00 AM - 6:00 PM', 'Sábados: 9:00 AM - 2:00 PM'],
  claimsPath: '/libro-de-reclamaciones/',

  // Cifras publicadas en la web actual (gestionvertical.com).
  stats: [
    { value: '100+', label: 'Edificios administrados' },
    { value: '2,500+', label: 'Usuarios contentos' },
    { value: '300+', label: 'Reseñas de usuarios' },
    { value: '13+', label: 'Años de experiencia' },
  ],

  // PENDIENTE: completar URLs. Las redes sin URL se muestran desactivadas.
  social: [
    { label: 'Instagram', icon: 'instagram', url: '' },
    { label: 'Facebook', icon: 'facebook', url: '' },
    { label: 'LinkedIn', icon: 'linkedin', url: '' },
  ],

  nav: [
    { label: 'Inicio', href: '/' },
    { label: 'Servicios', href: '/servicios/' },
    { label: 'Edificios', href: '/edificios/' },
    { label: 'Equipo', href: '/equipo/' },
    { label: 'Nosotros', href: '/nosotros/' },
    { label: 'Conocimiento', href: '/conocimiento/' },
  ],

  // Landing comercial independiente para juntas y propietarios.
  landingPath: '/administracion-de-edificios-lima/',
};

export const waLink = (message = site.whatsapp.defaultMessage) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;

// Distritos sugeridos para el campo "Distrito" de los formularios (texto libre).
export const districts = [
  'Barranco', 'Breña', 'Chorrillos', 'Jesús María', 'La Molina', 'La Victoria', 'Lima (Cercado)',
  'Lince', 'Los Olivos', 'Magdalena del Mar', 'Miraflores', 'Pueblo Libre', 'San Borja',
  'San Isidro', 'San Miguel', 'Santiago de Surco', 'Surquillo', 'Callao',
];
