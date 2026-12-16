import type { Hex } from './hex.types';

/** Centro del hex en un plano (tamaño 1, flat-top, y crece hacia abajo). Sirve para ángulos. */
export function hexToPixel(hex: Hex): { x: number; y: number } {
  return { x: 1.5 * hex.q, y: Math.sqrt(3) * (hex.r + hex.q / 2) };
}
