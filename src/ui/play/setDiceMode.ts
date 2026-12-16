import type { DiceMode } from './DiceSetup.types';
import type { PlayState } from './PlayState.types';
import { resumePending } from './resumePending';

/**
 * Cambia entre dados automáticos y manuales en cualquier momento. Si había un dado pedido y
 * pasas a automático, la operación pendiente se repite al instante con la semilla.
 */
export function setDiceMode(state: PlayState, mode: DiceMode): PlayState {
  const next = { ...state, request: null, dice: { ...state.dice, mode } };
  return resumePending(next);
}
