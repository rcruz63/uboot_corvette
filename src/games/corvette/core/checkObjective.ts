import type { GameState } from '../state.types';
import { endGame } from './endGame';
import { isObjectiveMet } from './isObjectiveMet';

/**
 * Comprueba la victoria en el momento (p. 6; vídeo 1:05:35). Solo escolta y destruir todo se
 * ganan sin salir del mapa; rescate y 'destruir y volver' se ganan al salir (legalMove/applyMove).
 */
export function checkObjective(state: GameState): GameState {
  if (state.status !== 'playing' || !isObjectiveMet(state)) return state;
  const kind = state.data.mission.objective.kind;
  if (kind === 'escort') return endGame(state, 'won', 'All merchants left the map');
  if (kind === 'destroyAll')
    return endGame(state, 'won', 'All U-Boats and Heinkels destroyed');
  return state;
}
