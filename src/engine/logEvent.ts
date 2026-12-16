import type { GameEvent, RollRecord, RuleRef } from './event.types';

/** Lo mínimo que `logEvent` necesita del estado de cualquier juego. */
export interface LoggedState {
  readonly turn: number;
  readonly phase: string;
  readonly events: readonly GameEvent[];
}

/** Añade al registro una regla aplicada (con la tirada que la provocó, si la hubo). */
export function logEvent<S extends LoggedState>(
  state: S,
  rule: RuleRef,
  result: string,
  roll?: RollRecord,
): S {
  const base = { seq: state.events.length + 1, turn: state.turn, phase: state.phase };
  const event = roll ? { ...base, rule, roll, result } : { ...base, rule, result };
  return { ...state, events: [...state.events, event] };
}
