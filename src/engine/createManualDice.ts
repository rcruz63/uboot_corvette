import type { Dice } from './dice.types';
import { DiceRequestError } from './DiceRequestError';
import { DiceValueError } from './DiceValueError';

/**
 * Dados reales: consume los valores dados en orden. Si se acaban lanza `DiceRequestError`.
 * Como `applyAction` y `resolveAutomatic` son puras, la UI atrapa el error, pide el valor
 * al jugador y repite la misma llamada desde el mismo estado con un valor más.
 */
export function createManualDice(values: readonly number[]): Dice {
  let next = 0;
  return {
    roll(sides: number, purpose = 'tirada'): number {
      const value = values[next];
      if (value === undefined) throw new DiceRequestError(sides, purpose);
      if (!Number.isInteger(value) || value < 1 || value > sides) {
        throw new DiceValueError(`Valor ${value} fuera de 1..${sides}`);
      }
      next += 1;
      return value;
    },
  };
}
