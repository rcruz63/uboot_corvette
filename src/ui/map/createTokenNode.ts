import { s } from '../dom/s';
import type { Token } from '../game/GameSession.types';

// Siluetas simples, dibujadas apuntando al norte (arista 1) y centradas en (0,0).
const SHAPES: Readonly<Record<Token['kind'], string>> = {
  uboat: '0,-22 8,-10 8,16 0,22 -8,16 -8,-10',
  merchant: '0,-20 11,-10 11,18 -11,18 -11,-10',
  corvette: '0,-22 8,-6 8,18 -8,18 -8,-6',
  destroyer: '0,-24 7,-8 7,20 -7,20 -7,-8',
  plane: '0,-20 4,-6 20,6 4,6 3,18 10,22 -10,22 -3,18 -4,6 -20,6 -4,-6',
};

/** Ficha: silueta que gira con la orientación y rótulo fijo. La posición la pone `placeToken`. */
export function createTokenNode(token: Token): SVGElement {
  return s(
    'g',
    { class: `token ${token.kind}`, 'data-token': token.id },
    s('title', {}, token.label),
    s('g', { class: 'rot' }, s('polygon', { class: 'body', points: SHAPES[token.kind] })),
    s('text', { class: 'tag', y: 4, 'text-anchor': 'middle' }, token.id),
  );
}
