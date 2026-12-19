# Gestión Vertical — Web corporativa (beta 2)

Web corporativa multipágina generada como HTML estático (buena para SEO y velocidad), con un generador en Node **sin dependencias**.

## Uso

```bash
npm run dev       # genera dist/ y abre http://localhost:4321
npm run build     # solo genera dist/
```

Requiere Node 18+. No hay `npm install`.

## Rutas

| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/administracion-de-edificios-lima/` | **Landing comercial** para juntas y propietarios (cabecera simplificada, formulario de evaluación) |
| `/servicios/` | Servicios (con anclas `#gestion-administrativa`, etc.) |
| `/edificios/` y `/edificios/<slug>/` | Portafolio + ficha de cada edificio |
| `/equipo/` | Organigrama y equipo por áreas |
| `/nosotros/` | Empresa, historia, filosofía, valores |
| `/conocimiento/` y `/conocimiento/<slug>/` | Artículos y categorías |
| `/contacto/` | Canales de contacto + formulario |

## Estructura

```
src/data/        ← TODO EL CONTENIDO EDITABLE
  site.mjs         WhatsApp, correo, redes, navegación, dominio
  images.mjs       Catálogo central de fotografías
  buildings.mjs    Edificios (agrega uno y se crea su ficha)
  team.mjs         Equipo por áreas (foto, cargo, bio, experiencia, especialidad)
  services.mjs     Servicios y diferenciadores
  knowledge.mjs    Categorías y artículos
src/lib/         Layout (header/footer/WhatsApp), componentes e iconos
src/pages/       Una plantilla por página
public/assets/   CSS, JS y favicon (se copian tal cual)
build.mjs        Generador → dist/
_beta-original/  Beta anterior de una sola página (referencia, no se publica)
```

## Formularios

No hay backend: al enviar, el formulario valida y abre WhatsApp con el mensaje armado. Si más adelante se usa un servicio de formularios (Formspree, Netlify Forms, API propia), se cambia en `public/assets/js/site.js`.

## Despliegue en Vercel

`vercel.json` ya define `buildCommand: node build.mjs` y `outputDirectory: dist`. Define la variable de entorno **`SITE_URL`** (p. ej. `https://www.dominio.pe`) para generar canonical, Open Graph y `sitemap.xml`.

## PENDIENTE antes del lanzamiento público

**Datos de contacto** (`src/data/site.mjs`)
- [ ] Confirmar que `51924986576` es el WhatsApp comercial oficial (tomado de la beta anterior).
- [ ] Correo, teléfono fijo (si aplica), dirección y horario de atención (hoy se muestran como "Por confirmar").
- [ ] URLs de Instagram, Facebook y LinkedIn (hoy aparecen desactivadas).
- [ ] Dominio definitivo → `SITE_URL`.

**Fotografías** (`src/data/images.mjs`, `buildings.mjs`)
- [ ] Todas las fotos son **referenciales** de Unsplash y llevan la etiqueta "Foto referencial". Reemplazar por fotos reales y autorizadas; al hacerlo poner `referential: false`.
- [ ] Logo: se recreó en SVG (`src/lib/icons.mjs`) a partir de la referencia. Idealmente reemplazar por el archivo vectorial oficial.

**Equipo** (`src/data/team.mjs`)
- [ ] **Las fotos del equipo son retratos de stock (Unsplash) de personas que NO son los integrantes.** Reemplazar por las fotos oficiales en `team.mjs` antes de publicar. Fotos reales de referencia de 10 integrantes en `fotos-equipo-originales/` (versión recortada a fondo blanco en `fotos-equipo-originales/procesadas/`).
- [ ] Cargos exactos, descripciones, experiencia y especialidades. Hoy solo se usan nombre y área.
- [ ] Confirmar la estructura del organigrama (posición de Coordinación).
- [ ] Área técnica: confirmar servicios además de bombeo y tableros eléctricos.

**Edificios** (`src/data/buildings.mjs`)
- [ ] Distrito y descripción de cada edificio (hoy "Por confirmar"). Autorización de las juntas para mostrar nombres y fotos.

**Contenido**
- [ ] Validar alcance de cada servicio (`services.mjs`).
- [ ] Historia y fechas (página Nosotros: hoy es una estructura vacía).
- [ ] Valores corporativos (propuestos a partir de los atributos de marca).
- [ ] Proceso "Cómo trabajamos" y frases "Sin compromiso" / "Respuesta por WhatsApp o correo" de la landing.
- [ ] Revisión editorial de los 3 artículos borrador (`draft: true`).
- [ ] Aviso de privacidad / tratamiento de datos personales para los formularios.
