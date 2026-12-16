import type { GameState, Phase } from '../state.types';

/** Pasa a la fase siguiente salvo que la partida ya haya terminado (entonces la fase es `ended`). */
export function advancePhase(state: GameState, next: Phase): GameState {
  return state.status === 'playing' ? { ...state, phase: next, ap: null } : state;
}
