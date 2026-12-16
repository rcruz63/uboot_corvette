import { formatHexId, type Hex } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { idSet } from '../../../engine';

/** Mar poco profundo: el U-Boat solo puede estar en Superficie o Periscopio (p. 5). */
export function isShallowHex(state: GameState, hex: Hex): boolean {
  return idSet(state.data.mission.shallow).has(formatHexId(hex));
}
