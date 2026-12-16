import type { Hex } from './hex.types';

/** Clave de texto para usar un hex en `Set` y `Map`. */
export function hexKey(hex: Hex): string {
  return `${hex.q},${hex.r}`;
}
