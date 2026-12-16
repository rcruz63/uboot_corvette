import type { Dice, RollRecord } from '../../../engine';
import type { GameState } from '../state.types';

export interface RollResult {
  readonly state: GameState;
  readonly values: readonly number[];
  readonly record: RollRecord;
}

/**
 * Tira `count` dados de `sides` caras por la interfaz `Dice` (regla de oro: ningún resultado
 * se decide fuera de ella) y cuenta las tiradas para poder reanudar la secuencia con la semilla.
 */
export function rollDice(
  state: GameState,
  dice: Dice,
  count: number,
  sides: number,
  purpose: string,
): RollResult {
  const values: number[] = [];
  for (let i = 0; i < count; i += 1) {
    const label = count > 1 ? `${purpose} (${i + 1}/${count})` : purpose;
    values.push(dice.roll(sides, label));
  }
  const next = { ...state, rollCount: state.rollCount + count };
  return { state: next, values, record: { sides, values, purpose } };
}
