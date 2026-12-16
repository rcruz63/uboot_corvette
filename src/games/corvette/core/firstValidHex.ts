import { hexRay, type Direction, type Hex } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { canSee } from './canSee';
import { isLandHex } from './isLandHex';
import { isOnBoard } from './isOnBoard';

function isValidSpot(state: GameState, origin: Hex, hex: Hex): boolean {
  if (!isOnBoard(state, hex) || isLandHex(state, hex)) return false;
  return canSee(state, origin, hex);
}

/**
 * Hex donde colocar un U-Boat nuevo (p. 9, 20): `distance` hexes desde `origin` en `dir`; si
 * es tierra, fuera del mapa o sin visión, se retrocede hex a hex hasta 1 (nunca 0).
 */
export function firstValidHex(
  state: GameState,
  origin: Hex,
  dir: Direction,
  distance: number,
): Hex | undefined {
  const ray = hexRay(origin, dir, distance);
  return [...ray].reverse().find((hex) => isValidSpot(state, origin, hex));
}
