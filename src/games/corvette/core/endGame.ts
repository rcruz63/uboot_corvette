import { logEvent } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';

/** Cierra la partida. Solo la primera causa cuenta: una vez terminada no se reescribe. */
export function endGame(
  state: GameState,
  status: 'won' | 'lost',
  reason: string,
): GameState {
  if (state.status !== 'playing') return state;
  const rule = status === 'won' ? RULES.victory : RULES.defeat;
  const closed = { ...state, status, endReason: reason, phase: 'ended' as const };
  return logEvent(
    { ...closed, pending: null },
    rule,
    `${status.toUpperCase()}: ${reason}`,
  );
}
