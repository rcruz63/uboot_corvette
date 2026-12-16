import type { GameState } from '../state.types';

/** Tras la fase 6 el turno vuelve a la fase 1 (p. 9): no hay límite de turnos. */
export function startNextTurn(state: GameState): GameState {
  if (state.status !== 'playing') return state;
  return { ...state, turn: state.turn + 1, phase: 'uboat', ap: null };
}
