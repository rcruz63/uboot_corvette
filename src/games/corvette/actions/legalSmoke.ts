import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { canAfford } from './canAfford';
import { smokeHexes } from './smokeHexes';

/** DEPLOY SMOKE (p. 14): una vez por turno y como última acción. */
export function legalSmoke(state: GameState): readonly Action[] {
  if (state.smokeUsed || !canAfford(state, state.data.tables.costs.smoke)) return [];
  return smokeHexes(state).map((hex): Action => ({ type: 'DEPLOY_SMOKE', hex }));
}
