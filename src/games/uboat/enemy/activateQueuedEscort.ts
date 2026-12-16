import type { Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { activateEscort } from './activateEscort';

/** Activa un escolta de la cola y lo saca de ella. Quita también la decisión pendiente. */
export function activateQueuedEscort(
  state: GameState,
  dice: Dice,
  shipId: string,
): GameState {
  const queue = (state.escortQueue ?? []).filter((slot) => slot.id !== shipId);
  const ready = { ...state, escortQueue: queue, pending: null };
  return activateEscort(ready, dice, shipId);
}
