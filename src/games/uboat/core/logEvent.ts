import type { RollRecord, RuleRef } from '../../../engine';
import type { GameState } from '../state.types';

/** Añade al registro una regla aplicada (con la tirada que la provocó, si la hubo). */
export function logEvent(
  state: GameState,
  rule: RuleRef,
  result: string,
  roll?: RollRecord,
): GameState {
  const base = { seq: state.events.length + 1, turn: state.turn, phase: state.phase };
  const event = roll ? { ...base, rule, roll, result } : { ...base, rule, result };
  return { ...state, events: [...state.events, event] };
}
