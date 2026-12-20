// ─────────────────────────────────────────────────────────────
// MAQUETA 3D (CSS 3D, sin librerías): dos torres, podio con salas interiores
// y terraza con áreas comunes. Es una maqueta ILUSTRATIVA, no un edificio real.
// ─────────────────────────────────────────────────────────────
import { icon } from './icons.mjs';

// Caja 3D centrada en (x, y, z); y es la altura del centro sobre el suelo (positiva = arriba).
function box({ w, h, d, x = 0, y = 0, z = 0, cls = '', area = '', skip = [] }) {
  const f = {
    f: `width:${w}px;height:${h}px;margin:${-h / 2}px 0 0 ${-w / 2}px;transform:translateZ(${d / 2}px)`,
    b: `width:${w}px;height:${h}px;margin:${-h / 2}px 0 0 ${-w / 2}px;transform:rotateY(180deg) translateZ(${d / 2}px)`,
    r: `width:${d}px;height:${h}px;margin:${-h / 2}px 0 0 ${-d / 2}px;transform:rotateY(90deg) translateZ(${w / 2}px)`,
    l: `width:${d}px;height:${h}px;margin:${-h / 2}px 0 0 ${-d / 2}px;transform:rotateY(-90deg) translateZ(${w / 2}px)`,
    t: `width:${w}px;height:${d}px;margin:${-d / 2}px 0 0 ${-w / 2}px;transform:rotateX(90deg) translateZ(${h / 2}px)`,
    u: `width:${w}px;height:${d}px;margin:${-d / 2}px 0 0 ${-w / 2}px;transform:rotateX(-90deg) translateZ(${h / 2}px)`,
  };
  const faces = Object.entries(f)
    .filter(([k]) => !skip.includes(k))
    .map(([k, st]) => `<i class="fc fc-${k}" style="${st}"></i>`)
    .join('');
  return `<div class="bx ${cls}"${area ? ` data-area="${area}"` : ''} style="transform:translate3d(${x}px,${-y}px,${z}px)">${faces}</div>`;
}

// Billboard: marcador numerado que siempre mira al frente.
const pin = (n, x, y, z, area) =>
  `<button class="pin3d" type="button" data-pin="${area}" style="--x:${x}px;--y:${-y}px;--z:${z}px" aria-label="Ver área ${n}"><span>${n}</span></button>`;

export const modelAreas = [
  { id: 'terraza', n: 1, name: 'Azotea con terraza', icon: 'eye', text: 'Espacio en lo alto de las torres para reuniones y descanso.' },
  { id: 'piscina', n: 2, name: 'Piscina', icon: 'activity', text: 'Control de uso, limpieza y mantenimiento del equipo.' },
  { id: 'parrillas', n: 3, name: 'Parrillas', icon: 'users', text: 'Reservas ordenadas y cuidado de la zona de parrillas.' },
  { id: 'patios', n: 4, name: 'Patios y jardines', icon: 'heart', text: 'Mantenimiento de las áreas verdes y espacios abiertos.' },
  { id: 'juegos', n: 5, name: 'Área de juegos', icon: 'smile', text: 'Un espacio seguro para los niños del edificio.' },
  { id: 'sum', n: 6, name: 'SUM', icon: 'users', text: 'Sala de uso múltiple: asambleas, reuniones y eventos.' },
  { id: 'gimnasio', n: 7, name: 'Gimnasio', icon: 'bolt', text: 'Mantenimiento de equipos y control de horarios.' },
  { id: 'sala-ninos', n: 8, name: 'Sala de niños', icon: 'smile', text: 'Ambiente interior para los más pequeños.' },
];

export function buildingModel() {
  const towerFaces = 'win';
  const parts = [
    // Suelo
    box({ w: 760, h: 2, d: 520, y: -1, cls: 'ground' }),
    // Podio (el frente se abre con el scroll)
    box({ w: 520, h: 60, d: 260, y: 30, cls: 'podium', skip: ['f'] }),
    `<i class="podium-front" style="width:520px;height:60px;margin:${-30 - 30}px 0 0 -260px;transform:translateZ(130px)"></i>`,
    // Salas interiores
    box({ w: 150, h: 46, d: 200, x: -170, y: 24, z: 0, cls: 'room room-sum', area: 'sum', skip: ['f'] }),
    box({ w: 150, h: 46, d: 200, x: 0, y: 24, z: 0, cls: 'room room-gym', area: 'gimnasio', skip: ['f'] }),
    box({ w: 150, h: 46, d: 200, x: 170, y: 24, z: 0, cls: 'room room-kids', area: 'sala-ninos', skip: ['f'] }),
    // Torres
    box({ w: 130, h: 270, d: 130, x: -170, y: 195, z: -60, cls: `tower ${towerFaces}`, area: 'torre' }),
    box({ w: 130, h: 270, d: 130, x: 170, y: 195, z: -60, cls: `tower ${towerFaces}`, area: 'torre' }),
    // Azoteas con terraza
    box({ w: 100, h: 5, d: 100, x: -170, y: 342, z: -60, cls: 'pergola', area: 'terraza' }),
    box({ w: 100, h: 5, d: 100, x: 170, y: 342, z: -60, cls: 'pergola', area: 'terraza' }),
    box({ w: 6, h: 24, d: 6, x: -208, y: 326, z: -22, cls: 'post', area: 'terraza' }),
    box({ w: 6, h: 24, d: 6, x: -132, y: 326, z: -22, cls: 'post', area: 'terraza' }),
    box({ w: 6, h: 24, d: 6, x: 132, y: 326, z: -22, cls: 'post', area: 'terraza' }),
    box({ w: 6, h: 24, d: 6, x: 208, y: 326, z: -22, cls: 'post', area: 'terraza' }),
    // Cubierta del podio: terraza con áreas comunes
    box({ w: 160, h: 2, d: 90, x: -150, y: 61, z: 70, cls: 'pool', area: 'piscina' }),
    box({ w: 18, h: 14, d: 14, x: 40, y: 68, z: 92, cls: 'grill', area: 'parrillas' }),
    box({ w: 18, h: 14, d: 14, x: 75, y: 68, z: 92, cls: 'grill', area: 'parrillas' }),
    box({ w: 18, h: 14, d: 14, x: 110, y: 68, z: 92, cls: 'grill', area: 'parrillas' }),
    box({ w: 110, h: 2, d: 36, x: 75, y: 61, z: 92, cls: 'deck-wood', area: 'parrillas' }),
    box({ w: 120, h: 2, d: 120, x: 0, y: 61, z: -50, cls: 'garden', area: 'patios' }),
    box({ w: 14, h: 30, d: 14, x: -25, y: 76, z: -70, cls: 'tree', area: 'patios' }),
    box({ w: 14, h: 30, d: 14, x: 25, y: 76, z: -30, cls: 'tree', area: 'patios' }),
    box({ w: 14, h: 24, d: 14, x: 0, y: 73, z: -90, cls: 'tree', area: 'patios' }),
    box({ w: 90, h: 2, d: 70, x: 200, y: 61, z: 85, cls: 'play', area: 'juegos' }),
    box({ w: 16, h: 18, d: 16, x: 185, y: 70, z: 85, cls: 'toy toy-a', area: 'juegos' }),
    box({ w: 16, h: 28, d: 16, x: 215, y: 75, z: 95, cls: 'toy toy-b', area: 'juegos' }),
  ].join('');

  const pins = [
    pin(1, -170, 372, -60, 'terraza'),
    pin(2, -150, 95, 70, 'piscina'),
    pin(3, 75, 100, 92, 'parrillas'),
    pin(4, 0, 112, -50, 'patios'),
    pin(5, 200, 100, 85, 'juegos'),
    pin(6, -170, 46, 100, 'sum'),
    pin(7, 0, 46, 100, 'gimnasio'),
    pin(8, 170, 46, 100, 'sala-ninos'),
  ].join('');

  const list = modelAreas
    .map((a) => `<li><button type="button" class="area-btn" data-area-btn="${a.id}"><b>${a.n}</b><span>${a.name}</span></button></li>`)
    .join('');

  return `<section class="model" data-model>
  <div class="model-sticky">
    <div class="container model-grid">
      <div class="model-copy">
        <p class="eyebrow eyebrow--light">Maqueta interactiva</p>
        <h2>Cuidamos cada espacio <em>de tu edificio.</em></h2>
        <p class="model-lead">Gira la maqueta, haz scroll para abrir el podio y toca un área para conocerla.</p>
        <ul class="area-list">${list}</ul>
        <div class="area-info" data-area-info aria-live="polite"><strong>Toca un área</strong><span>Descubre qué espacios acompañamos en la gestión diaria.</span></div>
        <p class="model-note">${icon('file')} Maqueta ilustrativa. Las áreas comunes varían en cada edificio.</p>
      </div>
      <div class="model-stage" data-stage>
        <div class="scene" data-scene>${parts}${pins}</div>
        <div class="stage-hint"><span></span>Arrastra para girar</div>
      </div>
    </div>
  </div>
</section>`;
}
