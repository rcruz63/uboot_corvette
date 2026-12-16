import type { Action } from './action.types';
import type { GameState } from './state.types';
import { legalPlayerActions } from './actions/legalPlayerActions';
import { legalSetup } from './actions/legalSetup';

/**
 * Acciones permitidas ahora (regla de oro): la UI solo muestra estas. Con una decisión pendiente
 * (elegir U-Boat en la detección) solo se ofrece elegir; en fases automáticas no hay ninguna.
 */
export function legalActions(state: GameState): readonly Action[] {
  if (state.status !== 'playing') return [];
  if (state.pending) {
    return state.pending.candidates.map((targetId): Action => ({
      type: 'CHOOSE_UBOAT',
      targetId,
    }));
  }
  if (state.phase === 'setup') return legalSetup();
  if (state.phase === 'corvette') return legalPlayerActions(state);
  return [];
}
