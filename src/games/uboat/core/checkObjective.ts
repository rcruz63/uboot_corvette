import type { GameState } from '../state.types';
import { endGame } from './endGame';
import { isObjectiveMet } from './isObjectiveMet';

/** Misiones sin flecha de salida (6 y 9) se ganan al cumplir el objetivo (p. 34, 40). */
export function checkObjective(state: GameState): GameState {
  if (state.status !== 'playing') return state;
  if (state.data.mission.uboatExit !== null) return state;
  if (!isObjectiveMet(state)) return state;
  return endGame(state, 'won', 'Mission objective completed');
}
