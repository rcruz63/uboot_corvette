import type { Direction, Hex } from './hex.types';

/** Vector axial de cada arista, en el orden del dado de dirección (dudas.es.md nº 2). */
export const HEX_DIRECTIONS: Readonly<Record<Direction, Hex>> = {
  1: { q: 0, r: -1 },
  2: { q: 1, r: -1 },
  3: { q: 1, r: 0 },
  4: { q: 0, r: 1 },
  5: { q: -1, r: 1 },
  6: { q: -1, r: 0 },
};

export const ALL_DIRECTIONS: readonly Direction[] = [1, 2, 3, 4, 5, 6];
