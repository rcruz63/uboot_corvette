import { h } from '../dom/h';
import { s } from '../dom/s';
import type { MapView } from '../game/GameSession.types';
import { t } from '../i18n/t';
import { createTokenNode } from './createTokenNode';
import { describeMap } from './describeMap';
import { drawBoard } from './drawBoard';
import { findImpacts } from './findImpacts';
import { HEX_HEIGHT, HEX_SIZE, MARGIN } from './mapConstants';
import { placeToken } from './placeToken';
import { spawnExplosion } from './spawnExplosion';

export interface MapHandle {
  readonly element: HTMLElement;
  update(map: MapView): void;
}

function viewBox(map: MapView): string {
  const width = MARGIN * 2 + HEX_SIZE * (2 + (map.cols - 1) * 1.5);
  const height = MARGIN * 2 + HEX_HEIGHT * (map.rows + 0.5);
  return `0 0 ${width.toFixed(0)} ${height.toFixed(0)}`;
}

/**
 * Mapa SVG propio (nada del PDF). Las fichas se crean una vez y después solo cambian de
 * `transform`: CSS las desliza. Cada impacto nuevo lanza una explosión sobre su hex.
 */
export function createMapView(first: MapView): MapHandle {
  const nodes = new Map<string, SVGElement>();
  const tokens = s('g', { class: 'tokens' });
  const effects = s('g', { class: 'effects' });
  const svg = s(
    'svg',
    {
      viewBox: viewBox(first),
      role: 'img',
      'aria-label': t('play.map'),
      class: 'map-svg',
    },
    drawBoard(first),
    tokens,
    effects,
  );
  const positions = h('ul', { class: 'sr-only', 'aria-live': 'polite' });
  let current: MapView | null = null;

  function sync(map: MapView): void {
    map.tokens.forEach((token) => {
      const node = nodes.get(token.id) ?? tokens.appendChild(createTokenNode(token));
      nodes.set(token.id, node);
      placeToken(node, token);
    });
    const alive = new Set(map.tokens.map((token) => token.id));
    [...nodes]
      .filter(([id]) => !alive.has(id))
      .forEach(([id, node]) => {
        node.remove();
        nodes.delete(id);
      });
  }

  function update(map: MapView): void {
    const impacts = current ? findImpacts(current.tokens, map.tokens, map) : [];
    sync(map);
    impacts.forEach((token) => spawnExplosion(effects, token.hex));
    positions.replaceChildren(...describeMap(map).map((line) => h('li', {}, line)));
    current = map;
  }

  update(first);
  return { element: h('div', { class: 'map-wrap' }, svg, positions), update };
}
