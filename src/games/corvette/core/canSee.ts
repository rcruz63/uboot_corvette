import { hasLineOfSight, hexDistance, type Hex } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { isLandHex } from './isLandHex';
import { isSmokeHex } from './isSmokeHex';

/**
 * Línea de visión (p. 6-7): la tierra la bloquea y el humo también, dentro, fuera y a través
 * de su hex (p. 14-15). Mismo hex o adyacente: siempre, salvo humo en alguno de los dos.
 */
export function canSee(state: GameState, from: Hex, to: Hex): boolean {
  if (isSmokeHex(state, from) || isSmokeHex(state, to)) return false;
  if (hexDistance(from, to) <= 1) return true;
  return hasLineOfSight(
    from,
    to,
    (hex) => isLandHex(state, hex) || isSmokeHex(state, hex),
  );
}
