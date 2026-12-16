import type { GameState } from '../state.types';
import { checkObjective } from './checkObjective';

/** Quita un Heinkel del mapa (derribado o fuera del mapa) y comprueba la victoria. */
export function removeHeinkel(state: GameState, planeId: string): GameState {
  const next = { ...state, planes: state.planes.filter((p) => p.id !== planeId) };
  return checkObjective(next);
}
