import type { Depth } from '../data/data.types';

/** Orden de profundidades de menos a más hondo (p. 8): 0 Superficie ... 3 Profundo. */
export const DEPTH_ORDER: readonly Depth[] = ['surface', 'periscope', 'medium', 'deep'];

export function depthRank(depth: Depth): number {
  return DEPTH_ORDER.indexOf(depth);
}

export function depthFromRank(rank: number): Depth {
  return DEPTH_ORDER[Math.max(0, Math.min(3, rank))] as Depth;
}
