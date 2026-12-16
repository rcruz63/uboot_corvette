import type { Hex } from './hex.types';
import { hexDistance } from './hexDistance';
import { hexLine } from './hexLine';

function clearOfLand(line: readonly Hex[], isLand: (hex: Hex) => boolean): boolean {
  return line.slice(1, -1).every((hex) => !isLand(hex));
}

/**
 * Línea de visión (U-Boat p. 6-7): solo la tierra la bloquea. Mismo hex o adyacente: siempre.
 * Con hexes intermedios vale la lectura más favorable cuando la línea corre por una arista.
 * Es recíproca porque se prueban las dos lecturas.
 */
export function hasLineOfSight(
  from: Hex,
  to: Hex,
  isLand: (hex: Hex) => boolean,
): boolean {
  // DUDA-MOTOR 8: la regla "más favorable" (p. 6-7) se aplica también a Rango 3, no solo a 2.
  if (hexDistance(from, to) <= 1) return true;
  const lines = [hexLine(from, to, 1), hexLine(from, to, -1)];
  return lines.some((line) => clearOfLand(line, isLand));
}
