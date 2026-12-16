import { formatHexId, type Hex } from '../../../engine/hex';
import { idSet } from '../../../engine';
import type { GameState } from '../state.types';

/**
 * Tierra: bloquea la línea de visión y el paso de barcos (p. 6, 12). Un islote bloquea el hex
 * entero (DUDA-MOTOR-C 5: el dueño aún no confirmó si es así).
 */
export function isLandHex(state: GameState, hex: Hex): boolean {
  return idSet(state.data.mission.land).has(formatHexId(hex));
}
