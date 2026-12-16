import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { uboatsInReach } from '../core/uboatsInReach';
import { canAfford } from './canAfford';

function detectionFor(state: GameState, level: 1 | 2): readonly Action[] {
  return uboatsInReach(state, level).map((u): Action => ({
    type: 'DETECTION',
    level,
    targetId: u.id,
  }));
}

/**
 * DETECTION (p. 14): se elige antes de tirar un U-Boat DL2 o DL1 a Rango 0-3 con visión, o un
 * DL0 del track (sin id: no tiene ficha).
 */
export function legalDetection(state: GameState): readonly Action[] {
  if (!canAfford(state, state.data.tables.costs.detection)) return [];
  const found = [...detectionFor(state, 2), ...detectionFor(state, 1)];
  return state.dl0 > 0 ? [...found, { type: 'DETECTION', level: 0 }] : found;
}
