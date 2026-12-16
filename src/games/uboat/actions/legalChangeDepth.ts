import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { depthRank } from '../core/depthRank';
import { isShallowHex } from '../core/isShallowHex';
import { maxRankForHull } from '../core/maxRankForHull';
import { shipAt } from '../core/shipAt';
import { affordableCost } from './canAfford';

function canGoDown(state: GameState, rank: number): boolean {
  const shallow = isShallowHex(state, state.sub.hex);
  const limit = Math.min(maxRankForHull(state.sub.hull), shallow ? 1 : 3);
  return rank + 1 <= limit && affordableCost(state, 'DEPTH_DOWN') !== undefined;
}

function canGoUp(state: GameState, rank: number): boolean {
  const floor = shipAt(state, state.sub.hex) ? 2 : 0;
  return rank - 1 >= floor && affordableCost(state, 'DEPTH_UP') !== undefined;
}

/**
 * CHANGE DEPTH (p. 10): un nivel, una vez por turno. En poco profundo no baja de Periscopio,
 * bajo un barco no sube de Medio, y el casco dañado limita lo hondo (dudas nº 12).
 */
export function legalChangeDepth(state: GameState): readonly Action[] {
  if (state.depthChanged) return [];
  const rank = depthRank(state.sub.depth);
  const down: Action[] = canGoDown(state, rank)
    ? [{ type: 'CHANGE_DEPTH', way: 'down' }]
    : [];
  const up: Action[] = canGoUp(state, rank) ? [{ type: 'CHANGE_DEPTH', way: 'up' }] : [];
  return [...up, ...down];
}
