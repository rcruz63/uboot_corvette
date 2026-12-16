import { hexEquals, type Hex } from '../../../engine/hex';
import type { GameState, Merchant } from '../state.types';

/** Mercante en ese hex (como mucho uno: un solo barco por hex, p. 6). */
export function merchantAt(state: GameState, hex: Hex): Merchant | undefined {
  return state.merchants.find((m) => hexEquals(m.hex, hex));
}
