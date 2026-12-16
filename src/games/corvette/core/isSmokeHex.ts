import { hexEquals, type Hex } from '../../../engine/hex';
import type { GameState } from '../state.types';

/** ¿Hay humo en ese hex? (p. 14-15) */
export function isSmokeHex(state: GameState, hex: Hex): boolean {
  return state.smoke !== null && hexEquals(state.smoke, hex);
}
