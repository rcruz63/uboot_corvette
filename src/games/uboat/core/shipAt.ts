import { hexEquals, type Hex } from '../../../engine/hex';
import type { GameState, Ship } from '../state.types';

/** Barco aliado en ese hex (como mucho uno, p. 6). */
export function shipAt(state: GameState, hex: Hex): Ship | undefined {
  return state.ships.find((ship) => hexEquals(ship.hex, hex));
}
