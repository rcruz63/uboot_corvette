import type { Hex } from './hex.types';

/** Convierte "E5" (columna A-, fila 1-) a axial. Columnas impares (B, D...) quedan medio hex más abajo. */
export function parseHexId(id: string): Hex {
  const match = /^([A-Z])([0-9]{1,2})$/.exec(id);
  if (!match) throw new Error(`Id de hex no válido: ${id}`);
  const col = (match[1] as string).charCodeAt(0) - 65;
  const row = Number(match[2]);
  return { q: col, r: row - (col - (col & 1)) / 2 };
}
