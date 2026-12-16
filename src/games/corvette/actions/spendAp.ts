import type { GameState } from '../state.types';

/** Resta `cost` de los AP del turno (los AP no bajan de 0). */
export function spendAp(state: GameState, cost: number): GameState {
  return { ...state, ap: Math.max(0, (state.ap ?? 0) - cost) };
}
