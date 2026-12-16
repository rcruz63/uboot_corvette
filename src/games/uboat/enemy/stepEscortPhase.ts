import type { Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { activateQueuedEscort } from './activateQueuedEscort';
import { buildEscortQueue } from './buildEscortQueue';

/**
 * Un paso de la fase 4 (p. 15): se activa primero el escolta más cercano. Si hay empate, el
 * libro deja elegir al jugador (dudas nº 4): se deja una decisión pendiente (`CHOOSE_ESCORT`).
 */
export function stepEscortPhase(state: GameState, dice: Dice): GameState {
  const queue = state.escortQueue ?? buildEscortQueue(state);
  const started = { ...state, escortQueue: queue };
  const first = queue[0];
  if (!first) return { ...started, escortQueue: null, phase: 'bombers' };
  const tied = queue.filter((slot) => slot.distance === first.distance);
  if (tied.length > 1) {
    const candidates = tied.map((slot) => slot.id);
    return { ...started, pending: { kind: 'escortOrder', candidates } };
  }
  return activateQueuedEscort(started, dice, first.id);
}
