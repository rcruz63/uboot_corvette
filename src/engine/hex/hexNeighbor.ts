import type { Direction, Hex } from './hex.types';
import { HEX_DIRECTIONS } from './hexDirections';

/** Hex vecino en la dirección dada. */
export function hexNeighbor(hex: Hex, direction: Direction): Hex {
  const delta = HEX_DIRECTIONS[direction];
  return { q: hex.q + delta.q, r: hex.r + delta.r };
}
