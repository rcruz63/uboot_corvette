import { hasLineOfSight, type Hex } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { isLandHex } from './isLandHex';

/** Línea de visión entre dos hexes con la tierra de la misión (p. 6-7). */
export function canSee(state: GameState, from: Hex, to: Hex): boolean {
  return hasLineOfSight(from, to, (hex) => isLandHex(state, hex));
}
