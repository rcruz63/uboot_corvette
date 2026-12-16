import type { GameState } from '../state.types';

/** Fin de la fase del jugador (p. 11): los AP sobrantes se pierden. */
export function applyEndPhase(state: GameState): GameState {
  return { ...state, phase: 'uboats', ap: null, smokeUsed: false };
}
