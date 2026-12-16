import type { GameState } from '../state.types';
import { checkObjective } from './checkObjective';

/** Quita un U-Boat del mapa y comprueba la victoria en el momento (dudas.es.md nº 20). */
export function removeUboat(state: GameState, uboatId: string): GameState {
  const next = { ...state, uboats: state.uboats.filter((u) => u.id !== uboatId) };
  return checkObjective(next);
}
