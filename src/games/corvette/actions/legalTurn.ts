import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { canAfford } from './canAfford';

/** TURN (p. 12): 1 arista sin mover. */
export function legalTurn(state: GameState): readonly Action[] {
  if (!canAfford(state, state.data.tables.costs.turn)) return [];
  return [
    { type: 'TURN', side: 'left' },
    { type: 'TURN', side: 'right' },
  ];
}
