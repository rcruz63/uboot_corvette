import type { Hex } from './hex.types';

/** Distancia en hexes (libro U-Boat p. 6: el rango se cuenta en hexes). */
export function hexDistance(a: Hex, b: Hex): number {
  const dq = a.q - b.q;
  const dr = a.r - b.r;
  return (Math.abs(dq) + Math.abs(dr) + Math.abs(dq + dr)) / 2;
}
