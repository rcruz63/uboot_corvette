import type { Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { logEvent } from './logEvent';
import { rollDice } from './rollDice';

export interface PickResult<T> {
  readonly state: GameState;
  readonly choice: T;
}

// Con 2 opciones: impar = primera, par = segunda. Con N: el valor es el índice + 1.
function indexFor(value: number, count: number): number {
  if (count === 2) return value % 2 === 1 ? 0 : 1;
  return value - 1;
}

/**
 * "Al azar" (dudas.es.md nº 1). Con 2 opciones: 1d6, impar = primera, par = segunda.
 * Con N opciones: 1d6 y se repite si sale más que N. La tirada se registra.
 */
export function pickAtRandom<T>(
  state: GameState,
  dice: Dice,
  options: readonly T[],
  purpose: string,
): PickResult<T> {
  let current = state;
  for (;;) {
    const roll = rollDice(current, dice, 1, 6, purpose);
    const index = indexFor(roll.values[0] as number, options.length);
    const chosen = options[index];
    const label =
      chosen === undefined ? 'reroll' : `option ${index + 1} of ${options.length}`;
    current = logEvent(
      roll.state,
      RULES.randomChoice,
      `${purpose}: ${label}`,
      roll.record,
    );
    if (chosen !== undefined) return { state: current, choice: chosen };
  }
}
