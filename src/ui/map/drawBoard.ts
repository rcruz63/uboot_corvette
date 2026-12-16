import { s } from '../dom/s';
import { t } from '../i18n/t';
import type { MapView } from '../game/GameSession.types';
import { hexCenter } from './hexCenter';
import { hexPoints } from './hexPoints';
import { allHexIds } from './hexId';

function terrainOf(id: string, map: MapView): string {
  if (map.land.includes(id)) return 'land';
  return map.shallow.includes(id) ? 'shallow' : 'sea';
}

function drawHex(id: string, map: MapView): SVGElement {
  const { x, y } = hexCenter(id);
  const terrain = terrainOf(id, map);
  const marks = [id === map.anchor ? '⚓' : '', id === map.target ? 'X' : ''].join('');
  return s(
    'g',
    { class: `hex ${terrain}`, 'data-hex': id },
    s('polygon', { points: hexPoints(x, y) }),
    s('text', { class: 'hex-id', x, y: y - 14, 'text-anchor': 'middle' }, id),
    marks
      ? s('text', { class: 'hex-mark', x, y: y + 18, 'text-anchor': 'middle' }, marks)
      : null,
  );
}

function drawRoute(route: readonly string[]): SVGElement {
  const points = route
    .map((id) => hexCenter(id))
    .map((p) => `${p.x},${p.y}`)
    .join(' ');
  return s('polyline', { class: 'route', points });
}

function drawExit(map: MapView): SVGElement | null {
  if (!map.exit) return null;
  const { x, y } = hexCenter(map.exit);
  return s(
    'polygon',
    { class: 'exit', points: hexPoints(x, y, 29) },
    s('title', {}, t('map.exit')),
  );
}

/** Capa fija del mapa: rejilla A-I con mar, poco profundo y tierra, rutas de mercantes y salida. */
export function drawBoard(map: MapView): SVGElement {
  return s(
    'g',
    { class: 'board' },
    ...(map.hexes ?? allHexIds(map.cols, map.rows)).map((id) => drawHex(id, map)),
    drawExit(map),
    ...map.routes.map(drawRoute),
  );
}
