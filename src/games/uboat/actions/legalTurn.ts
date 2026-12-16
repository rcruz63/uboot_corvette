import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { affordableCost } from './canAfford';

/** TURN (p. 10): una arista a izquierda o derecha. */
export function legalTurn(state: GameState): readonly Action[] {
  if (affordableCost(state, 'TURN') === undefined) return [];
  return [
    { type: 'TURN', side: 'left' },
    { type: 'TURN', side: 'right' },
  ];
}
