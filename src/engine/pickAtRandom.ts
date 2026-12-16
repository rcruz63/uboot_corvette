import type { Dice } from './dice.types';
import type { RuleRef } from './event.types';
import { logEvent, type LoggedState } from './logEvent';
import { rollDice, type RollState } from './rollDice';

export interface PickResult<S, T> {
  readonly state: S;
  readonly choice: T;
}

// Con 2 opciones: impar = primera, par = segunda. Con N: el valor es el índice + 1.
function indexFor(value: number, count: number): number {
  if (count === 2) return value % 2 === 1 ? 0 : 1;
  return value - 1;
}

/**
 * "Al azar" (dudas.es.md nº 1). Con 2 opciones: 1d6, impar = primera, par = segunda.
 * Con N opciones: 1d6 y se repite si sale más que N. La tirada se registra con `rule`.
 */
export function pickAtRandom<S extends LoggedState & RollState, T>(
  state: S,
  dice: Dice,
  options: readonly T[],
  purpose: string,
  rule: RuleRef,
): PickResult<S, T> {
  let current = state;
  for (;;) {
    const roll = rollDice(current, dice, 1, 6, purpose);
    const index = indexFor(roll.values[0] as number, options.length);
    const chosen = options[index];
    const label =
      chosen === undefined ? 'reroll' : `option ${index + 1} of ${options.length}`;
    current = logEvent(roll.state, rule, `${purpose}: ${label}`, roll.record);
    if (chosen !== undefined) return { state: current, choice: chosen };
  }
}
