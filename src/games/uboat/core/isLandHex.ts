import { formatHexId, type Hex } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { idSet } from '../../../engine';

/** Tierra: solo aviones la cruzan y bloquea la línea de visión (p. 5-6). */
export function isLandHex(state: GameState, hex: Hex): boolean {
  return idSet(state.data.mission.land).has(formatHexId(hex));
}
