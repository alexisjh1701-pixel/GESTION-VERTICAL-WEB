// ─────────────────────────────────────────────────────────────
// CONOCIMIENTO (contenido educativo / estrategia SEO)
// Para publicar un artículo: agrega un objeto a `articles` con `body` (HTML).
// Los artículos sin `body` se muestran como "Próximamente" y no generan página.
// `draft: true` muestra la etiqueta "En revisión" en la página del artículo.
// ─────────────────────────────────────────────────────────────

export const categories = [
  { slug: 'consejos-para-propietarios', name: 'Consejos para propietarios' },
  { slug: 'juntas-de-propietarios', name: 'Juntas de propietarios' },
  { slug: 'mantenimiento', name: 'Mantenimiento de edificios' },
  { slug: 'administracion', name: 'Administración' },
  { slug: 'cuotas-de-mantenimiento', name: 'Cuotas de mantenimiento' },
  { slug: 'morosidad', name: 'Morosidad' },
  { slug: 'proveedores', name: 'Proveedores' },
  { slug: 'instalaciones', name: 'Instalaciones' },
  { slug: 'seguridad', name: 'Seguridad' },
  { slug: 'gestion-de-comunidades', name: 'Gestión de comunidades' },
];

export const articles = [
  {
    slug: 'senales-de-que-tu-edificio-necesita-cambiar-de-administracion',
    title: 'Señales de que tu edificio necesita cambiar de administración',
    description: 'Cómo reconocer cuándo la gestión actual ya no responde a las necesidades de la comunidad y qué evaluar antes de tomar una decisión.',
    category: 'juntas-de-propietarios',
    readingTime: 4,
    draft: true,
    body: `
<p>Cambiar de administración es una decisión importante para cualquier junta. No siempre es necesario, pero hay señales que indican que la forma en que se gestiona el edificio ya no está funcionando.</p>
<h2>1. Los mismos problemas se repiten</h2>
<p>Si las incidencias vuelven una y otra vez —el agua, una bomba, una puerta, un ascensor— probablemente se están atendiendo los síntomas y no las causas. Una buena gestión registra cada incidencia, identifica patrones y prioriza soluciones.</p>
<h2>2. Nadie sabe en qué estado está cada tema</h2>
<p>Cuando la junta tiene que preguntar varias veces por el mismo asunto, falta seguimiento. La información sobre lo que se está coordinando debería ser clara y estar disponible sin necesidad de insistir.</p>
<h2>3. Los proveedores no cumplen y no pasa nada</h2>
<p>Trabajos que se retrasan, que quedan a medias o que no se supervisan son una señal de que nadie está haciendo seguimiento a los compromisos asumidos con la comunidad.</p>
<h2>4. La comunicación con los residentes es desordenada</h2>
<p>Mensajes que se pierden, comunicados tardíos o canales poco claros generan desconfianza y conflictos entre vecinos.</p>
<h2>5. La información administrativa no se entiende</h2>
<p>La junta y los propietarios deben poder entender cómo se está gestionando la comunidad. Si la información es confusa o llega tarde, es difícil tomar buenas decisiones.</p>
<h2>¿Qué evaluar antes de cambiar?</h2>
<p>Antes de decidir, conviene conversar con más de una administradora, conocer cómo trabajan, qué equipo está detrás y cómo hacen seguimiento a las incidencias. También es útil preparar una lista de los principales problemas del edificio para contrastar cada propuesta.</p>
`,
  },
  {
    slug: 'mantenimiento-preventivo-que-revisar-en-un-edificio',
    title: 'Mantenimiento preventivo: qué revisar periódicamente en un edificio',
    description: 'Una guía general sobre las instalaciones que conviene revisar de forma periódica para evitar interrupciones y gastos imprevistos.',
    category: 'mantenimiento',
    readingTime: 4,
    draft: true,
    body: `
<p>El mantenimiento preventivo consiste en revisar las instalaciones antes de que fallen. Además de reducir interrupciones, ayuda a la junta a planificar gastos en lugar de enfrentar emergencias.</p>
<h2>Sistemas de bombeo y agua</h2>
<p>Las electrobombas, cisternas y tanques son críticos para el día a día. Conviene programar revisiones periódicas y limpiezas según las recomendaciones del fabricante y del proveedor especializado.</p>
<h2>Tableros e instalaciones eléctricas</h2>
<p>Los tableros eléctricos de áreas comunes deben revisarse con personal calificado. Un problema eléctrico puede afectar bombas, iluminación, intercomunicadores y otros equipos del edificio.</p>
<h2>Ascensores</h2>
<p>Los ascensores requieren mantenimiento con empresas especializadas. Es importante que la junta conozca la frecuencia de visitas y los reportes del proveedor.</p>
<h2>Seguridad y emergencias</h2>
<p>Extintores, luces de emergencia, señalización y sistemas contra incendios deben mantenerse operativos y con sus revisiones al día.</p>
<h2>Áreas comunes</h2>
<p>Puertas, intercomunicadores, iluminación, jardines y zonas de uso común también forman parte del mantenimiento. Pequeñas fallas acumuladas afectan la convivencia y la percepción del edificio.</p>
<h2>Un calendario hace la diferencia</h2>
<p>La clave está en tener un calendario de mantenimiento, proveedores identificados y un responsable que haga seguimiento. Así la junta puede anticipar necesidades y priorizar con información.</p>
`,
  },
  {
    slug: 'morosidad-en-cuotas-de-mantenimiento-buenas-practicas',
    title: 'Morosidad en cuotas de mantenimiento: buenas prácticas para la junta',
    description: 'Ideas para prevenir y gestionar la morosidad en un edificio con transparencia, comunicación y reglas claras.',
    category: 'morosidad',
    readingTime: 3,
    draft: true,
    body: `
<p>La morosidad afecta a toda la comunidad: sin ingresos suficientes es difícil pagar servicios, proveedores y mantenimiento. Gestionarla bien requiere reglas claras y una comunicación respetuosa.</p>
<h2>Información clara desde el inicio</h2>
<p>Los propietarios pagan con más regularidad cuando entienden qué incluye la cuota, cómo se calcula y en qué se utiliza. La transparencia es la primera herramienta contra la morosidad.</p>
<h2>Recordatorios oportunos</h2>
<p>Un recordatorio a tiempo evita que una deuda pequeña se convierta en un problema. Los canales y la frecuencia de comunicación deben estar definidos.</p>
<h2>Reglas conocidas por todos</h2>
<p>El reglamento interno y los acuerdos de la junta deben ser conocidos por todos los propietarios. Aplicar las reglas de forma consistente genera confianza.</p>
<h2>Diálogo antes que conflicto</h2>
<p>Cada caso es distinto. Abrir un espacio de diálogo y, cuando corresponda, acordar formas de pago puede resolver situaciones que de otro modo se prolongan.</p>
<h2>Seguimiento ordenado</h2>
<p>Llevar un registro actualizado de pagos y deudas permite a la junta tomar decisiones con información y sin depender de la memoria de nadie.</p>
`,
  },
  // Temas planificados (sin página todavía)
  { slug: 'como-evaluar-a-un-proveedor', title: 'Cómo evaluar a un proveedor para tu edificio', category: 'proveedores' },
  { slug: 'como-se-define-la-cuota-de-mantenimiento', title: '¿Cómo se define la cuota de mantenimiento?', category: 'cuotas-de-mantenimiento' },
  { slug: 'rol-de-la-junta-de-propietarios', title: 'El rol de la junta de propietarios en la gestión del edificio', category: 'juntas-de-propietarios' },
  { slug: 'seguridad-en-areas-comunes', title: 'Seguridad en áreas comunes: puntos clave', category: 'seguridad' },
  { slug: 'sistemas-de-bombeo-lo-basico', title: 'Sistemas de bombeo: lo básico que todo propietario debería saber', category: 'instalaciones' },
  { slug: 'convivencia-en-edificios', title: 'Convivencia en edificios: cómo prevenir conflictos', category: 'gestion-de-comunidades' },
];

export const categoryName = (slug) => categories.find((c) => c.slug === slug)?.name ?? slug;
