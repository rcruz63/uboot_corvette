import type { GameState } from '../state.types';
import { promoteUboat } from '../core/promoteUboat';

/** El jugador elige entre varios U-Boats candidatos de la detección (p. 9). */
export function applyChooseUboat(state: GameState, targetId: string): GameState {
  return promoteUboat({ ...state, pending: null }, targetId, 'detection');
}
