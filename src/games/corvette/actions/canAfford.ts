import type { GameState } from '../state.types';

/** ¿Hay AP para pagar `cost`? */
export function canAfford(state: GameState, cost: number): boolean {
  return state.ap !== null && state.ap >= cost;
}
