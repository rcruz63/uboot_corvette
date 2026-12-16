import type { Hex } from './hex.types';

/** Inversa de `parseHexId`: da el nombre "E5" de un hex. */
export function formatHexId(hex: Hex): string {
  const row = hex.r + (hex.q - (hex.q & 1)) / 2;
  return `${String.fromCharCode(65 + hex.q)}${row}`;
}
