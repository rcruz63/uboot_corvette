import type { Depth } from '../data/data.types';
import { depthRank } from '../core/depthRank';

export type CostedAction =
  | 'MOVE'
  | 'TURN'
  | 'DEPTH_UP'
  | 'DEPTH_DOWN'
  | 'REPAIR'
  | 'FIRE_DECK_GUN'
  | 'LOAD_TORPS'
  | 'FIRE_TORPS';

// Costes en AP por profundidad Superficie / Periscopio / Medio / Profundo (p. 9-12).
// `undefined` = la acción no se puede hacer a esa profundidad.
const COSTS: Readonly<Record<CostedAction, readonly (number | undefined)[]>> = {
  MOVE: [1, 2, 3, 3],
  TURN: [1, 1, 2, 3],
  DEPTH_UP: [1, 1, 1, 1],
  DEPTH_DOWN: [2, 2, 2, 2],
  REPAIR: [2, 4, 4, 4],
  FIRE_DECK_GUN: [2, undefined, undefined, undefined],
  LOAD_TORPS: [1, 4, undefined, undefined],
  FIRE_TORPS: [2, 2, undefined, undefined],
};

export function actionCost(action: CostedAction, depth: Depth): number | undefined {
  return COSTS[action][depthRank(depth)];
}
