import type { TablesData } from '../data/data.types';

/** Dados que sirven en la detección, en orden numérico 4, 5, 6; los demás se descartan (p. 9). */
export function detectionDice(tables: TablesData, values: readonly number[]): number[] {
  const useful = [tables.detection.toDL3, tables.detection.toDL2, tables.detection.spawn];
  return values.filter((v) => useful.includes(v)).sort((a, b) => a - b);
}
