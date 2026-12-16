import { HEX_DIRECTIONS, hexEquals, turnDirection, type Hex } from '../../../engine/hex';
import type { Corvette } from '../state.types';

// Pares (a, b) del arco (dudas.es.md nº 19): 0 <= a, b <= 3 salvo (0, 0).
const PAIRS = Array.from(
  { length: 16 },
  (_, i) => [Math.floor(i / 4), i % 4] as const,
).filter(([a, b]) => a + b > 0);

function arcHex(origin: Hex, left: Hex, right: Hex, a: number, b: number): Hex {
  return {
    q: origin.q + left.q * a + right.q * b,
    r: origin.r + left.r * a + right.r * b,
  };
}

/**
 * Los 15 hexes del arco frontal del cañón de 4" (p. 13, dudas nº 19): un sector de 120° con
 * 3, 5 y 7 hexes a Rango 1, 2 y 3, líneas límite incluidas. `a` y `b` son pasos hacia cada
 * arista de proa (a 60° a cada lado del frente).
 */
export function gunArc(corvette: Corvette): readonly Hex[] {
  const left = HEX_DIRECTIONS[turnDirection(corvette.facing, 'left')];
  const right = HEX_DIRECTIONS[turnDirection(corvette.facing, 'right')];
  return PAIRS.map(([a, b]) => arcHex(corvette.hex, left, right, a, b));
}

export function inGunArc(corvette: Corvette, hex: Hex): boolean {
  return gunArc(corvette).some((h) => hexEquals(h, hex));
}
