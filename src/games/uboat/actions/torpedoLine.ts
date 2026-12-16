import { hexRay, type Direction, type Hex } from '../../../engine/hex';
import type { GameState, Ship } from '../state.types';
import { isLandHex } from '../core/isLandHex';
import { isOnBoard } from '../core/isOnBoard';
import { shipAt } from '../core/shipAt';

export interface LineTarget {
  readonly ship: Ship;
  readonly range: number;
}

const MAX_TORPEDO_RANGE = 9;

function targetAt(state: GameState, hex: Hex, range: number): LineTarget[] {
  const ship = shipAt(state, hex);
  return ship ? [{ ship, range }] : [];
}

/**
 * Barcos en la línea recta del torpedo, en orden, con su rango (1-9; el hex del U-Boat no
 * cuenta, p. 12). La línea se corta en la tierra o al salir del mapa (p. 6-7, sin visión).
 */
export function torpedoLine(
  state: GameState,
  direction: Direction,
): readonly LineTarget[] {
  const ray = hexRay(state.sub.hex, direction, MAX_TORPEDO_RANGE);
  const cut = ray.findIndex((hex) => !isOnBoard(state, hex) || isLandHex(state, hex));
  const open = cut === -1 ? ray : ray.slice(0, cut);
  return open.flatMap((hex, index) => targetAt(state, hex, index + 1));
}
