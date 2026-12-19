// ─────────────────────────────────────────────────────────────
// EQUIPO DE GESTIÓN VERTICAL
// Datos iniciales confirmados: nombre y área. Todo lo demás queda en null
// hasta que Gestión Vertical lo confirme.
//
// Campos disponibles por persona:
//   name        Nombre visible
//   role        Cargo (por defecto se muestra el nombre del área)
//   photo       Ruta a fotografía real autorizada, p. ej. '/assets/team/gonzalo-teran.jpg'
//   bio         Descripción breve
//   experience  Experiencia (texto)
//   specialty   Especialidad
// ─────────────────────────────────────────────────────────────

// Sin fotografías por ahora: se muestran iniciales hasta tener fotos oficiales autorizadas.
// Para agregar una: photos['Nombre'] = '/assets/team/nombre.jpg'
const photos = {};

// Descripciones breves, solo con lo confirmado del área de cada persona.
const bios = {
  'Gerencia General': 'Conduce la gestión general de la empresa.',
  'Coordinación': 'Coordina al equipo de gestión y a las áreas de soporte.',
  'Gestión de edificios': 'Acompaña el día a día de los edificios a su cargo.',
  'Pagos': 'Responsable de los pagos de las comunidades.',
  'Contabilidad': 'Responsable de la contabilidad de las comunidades.',
  'Área técnica': 'Atiende sistemas de bombeo y tableros eléctricos.',
  'Recursos humanos': 'Gestiona a las personas que forman parte del equipo.',
};

const person = (name, extra = {}) => ({
  name, role: null, photo: photos[name] ?? null, photoReferential: !photos[name]?.startsWith('/'),
  bio: extra.role ? bios[extra.role] ?? null : null, experience: null, specialty: null, ...extra,
});

export const teamAreas = [
  {
    id: 'direccion',
    name: 'Dirección',
    summary: 'Conduce la empresa y la relación con las comunidades que gestionamos.',
    icon: 'compass',
    members: [person('Gonzalo Terán', { role: 'Gerencia General' })],
  },
  {
    id: 'coordinacion',
    name: 'Coordinación',
    summary: 'Articula al equipo de gestión y las distintas áreas de soporte.',
    icon: 'layers',
    members: [person('Sebastián', { role: 'Coordinación' })],
  },
  {
    id: 'gestion',
    name: 'Gestión de edificios',
    summary: 'Personal dedicado al día a día de cada edificio y su junta.',
    icon: 'building',
    members: [
      'Alexis Quiroz', 'Arnaldo', 'Boris Huamán', 'Dafne', 'Sabrina', 'Andy',
      'Kehylin', 'Rubén Chirinos', 'Yurivith', 'Claudia', 'Nathalia Alor', 'Lenin',
    ].map((n) => person(n, { role: 'Gestión de edificios' })),
  },
  {
    id: 'finanzas',
    name: 'Administración y finanzas',
    summary: 'Pagos y contabilidad de las comunidades.',
    icon: 'clipboard',
    members: [
      person('Charo Tataje', { role: 'Pagos' }),
      person('Carlos Ramos', { role: 'Contabilidad' }),
    ],
  },
  {
    id: 'tecnica',
    name: 'Área técnica',
    summary: 'Servicios técnicos: sistemas de bombeo, tableros eléctricos y otros por confirmar.',
    icon: 'bolt',
    members: [person('Jonathan', { role: 'Área técnica' })],
  },
  {
    id: 'rrhh',
    name: 'Recursos humanos',
    summary: 'Gestión de las personas que forman parte del equipo.',
    icon: 'users',
    members: [person('Samantha', { role: 'Recursos humanos' })],
  },
];

export const teamCount = teamAreas.reduce((n, a) => n + a.members.length, 0);

export const initials = (name) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
