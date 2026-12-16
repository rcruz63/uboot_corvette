import {
  ALL_DIRECTIONS,
  formatHexId,
  hexEquals,
  hexNeighbor,
  type Hex,
} from '../../../engine/hex';
import type { GameState } from '../state.types';
import { isOnBoard } from '../core/isOnBoard';
import { merchantAt } from '../core/merchantAt';

function isEmpty(state: GameState, hex: Hex): boolean {
  const hasUboat = state.uboats.some((u) => hexEquals(u.hex, hex));
  const hasPlane = state.planes.some((p) => hexEquals(p.hex, hex));
  return !hasUboat && !hasPlane && merchantAt(state, hex) === undefined;
}

/**
 * Hexes donde se puede poner humo (p. 14-15): adyacentes a la corbeta, mar o tierra, sin barco,
 * U-Boat ni avión.
 */
export function smokeHexes(state: GameState): readonly string[] {
  return ALL_DIRECTIONS.map((d) => hexNeighbor(state.corvette.hex, d))
    .filter((hex) => isOnBoard(state, hex) && isEmpty(state, hex))
    .map(formatHexId);
}
