import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { canAfford } from './canAfford';
import { chargeTargets } from './chargeTargets';

/** DEPTH CHARGE (p. 13): hace falta algún U-Boat sumergido a Rango 0-1. */
export function legalDepthCharge(state: GameState): readonly Action[] {
  if (!canAfford(state, state.data.tables.costs.depthCharge)) return [];
  return chargeTargets(state).length > 0 ? [{ type: 'DEPTH_CHARGE' }] : [];
}
