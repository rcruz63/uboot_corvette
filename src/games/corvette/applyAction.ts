import type { ApplyResult, Dice } from '../../engine';
import type { Action } from './action.types';
import type { GameState } from './state.types';
import { actionKey } from './actions/actionKey';
import { executeAction } from './actions/executeAction';
import { legalActions } from './legalActions';

/**
 * Aplica una acción del jugador y devuelve un estado nuevo o un error tipado. Es atómica: si
 * los dados manuales se agotan (`DiceRequestError`) no cambia nada y se puede repetir la llamada.
 */
export function applyAction(
  state: GameState,
  action: Action,
  dice: Dice,
): ApplyResult<GameState> {
  if (state.status !== 'playing') {
    return { ok: false, error: { code: 'game_over', message: 'The game has ended' } };
  }
  const wanted = actionKey(action);
  if (!legalActions(state).some((legal) => actionKey(legal) === wanted)) {
    return {
      ok: false,
      error: { code: 'illegal_action', message: `Illegal action ${action.type}` },
    };
  }
  return { ok: true, state: executeAction(state, action, dice) };
}
