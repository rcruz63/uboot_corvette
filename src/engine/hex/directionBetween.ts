import type { Direction, Hex } from './hex.types';
import { ALL_DIRECTIONS } from './hexDirections';
import { hexEquals } from './hexEquals';
import { hexNeighbor } from './hexNeighbor';

/** Arista por la que `b` toca a `a` si son vecinos; `undefined` si no lo son. */
export function directionBetween(a: Hex, b: Hex): Direction | undefined {
  return ALL_DIRECTIONS.find((direction) => hexEquals(hexNeighbor(a, direction), b));
}
