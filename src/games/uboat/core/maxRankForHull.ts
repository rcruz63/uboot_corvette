// Profundidad máxima (rango) que aguanta el casco según sus marcas 0-3 (p. 16, 25; dudas nº 12).
const MAX_RANK_BY_HULL = [3, 2, 1, 0] as const;

/** Rango más hondo permitido con ese casco. */
export function maxRankForHull(hull: number): number {
  return MAX_RANK_BY_HULL[Math.min(3, hull)] ?? 0;
}
