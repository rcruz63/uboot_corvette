import type { Dice } from './dice.types';
import type { RollRecord } from './event.types';

/** Lo mínimo que `rollDice` necesita del estado de cualquier juego. */
export interface RollState {
  readonly rollCount: number;
}

export interface RollResult<S extends RollState> {
  readonly state: S;
  readonly values: readonly number[];
  readonly record: RollRecord;
}

/**
 * Tira `count` dados de `sides` caras por la interfaz `Dice` (regla de oro: ningún resultado
 * se decide fuera de ella) y cuenta las tiradas para poder reanudar la secuencia con la semilla.
 */
export function rollDice<S extends RollState>(
  state: S,
  dice: Dice,
  count: number,
  sides: number,
  purpose: string,
): RollResult<S> {
  const values: number[] = [];
  for (let i = 0; i < count; i += 1) {
    const label = count > 1 ? `${purpose} (${i + 1}/${count})` : purpose;
    values.push(dice.roll(sides, label));
  }
  const next = { ...state, rollCount: state.rollCount + count };
  return { state: next, values, record: { sides, values, purpose } };
}
