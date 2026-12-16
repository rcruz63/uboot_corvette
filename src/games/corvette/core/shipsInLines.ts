import {
  ALL_DIRECTIONS,
  hexKey,
  hexRay,
  type Direction,
  type Hex,
} from '../../../engine/hex';
import type { GameState } from '../state.types';
import { isLandHex } from './isLandHex';
import { isOnBoard } from './isOnBoard';
import { isSmokeHex } from './isSmokeHex';
import { shipViews, type ShipView } from './shipViews';

export interface LineHit {
  readonly dir: Direction;
  readonly range: number;
  readonly ship: ShipView;
}

/** Hexes de la línea recta que siguen siendo visibles: la tierra, el borde y el humo la cortan. */
function openRay(state: GameState, from: Hex, dir: Direction, max: number): Hex[] {
  const ray = hexRay(from, dir, max);
  const cut = ray.findIndex(
    (hex) => !isOnBoard(state, hex) || isLandHex(state, hex) || isSmokeHex(state, hex),
  );
  return cut === -1 ? [...ray] : ray.slice(0, cut);
}

function hitsOnLine(state: GameState, from: Hex, dir: Direction, max: number): LineHit[] {
  const byHex = new Map(shipViews(state).map((s) => [hexKey(s.hex), s]));
  const open = openRay(state, from, dir, max);
  return open.flatMap((hex, index) => {
    const ship = byHex.get(hexKey(hex));
    return ship ? [{ dir, range: index + 1, ship }] : [];
  });
}

/**
 * Barcos en las 6 líneas rectas desde `from` hasta `max` hexes, de cerca a lejos en cada
 * línea. El hex propio (rango 0) no cuenta (p. 17-19; vídeo 15:05, 48:21).
 */
export function shipsInLines(
  state: GameState,
  from: Hex,
  max: number,
): readonly LineHit[] {
  return ALL_DIRECTIONS.flatMap((dir) => hitsOnLine(state, from, dir, max));
}
