import { hexEquals, parseHexId } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { logEvent } from '../core/logEvent';

/**
 * Fin de la fase del U-Boat. Misiones especiales (p. 28, 38): el objetivo se cumple si al final
 * de esta fase está en Superficie en el hex X. Los AP sobrantes se pierden (p. 9).
 */
export function applyEndPhase(state: GameState): GameState {
  const { targetHex } = state.data.mission;
  const onTarget =
    targetHex !== null &&
    state.sub.depth === 'surface' &&
    hexEquals(state.sub.hex, parseHexId(targetHex));
  const base = { ...state, phase: 'merchants' as const, ap: null };
  if (!onTarget || state.targetReached) return base;
  return logEvent(
    { ...base, targetReached: true },
    RULES.victory,
    'Surfaced on the target hex: objective reached',
  );
}
