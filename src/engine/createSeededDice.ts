import type { SeededDice, SeededDiceState } from './dice.types';
import { assertSides } from './assertSides';
import { mulberry32Step } from './mulberry32Step';

/**
 * Dados con semilla. Para restaurar una partida guardada, pasa el `snapshot()`
 * como `restoreFrom`: la secuencia sigue donde se quedó.
 */
export function createSeededDice(
  seed: number,
  restoreFrom?: SeededDiceState,
): SeededDice {
  const start = restoreFrom ?? { seed, state: seed >>> 0, rollCount: 0 };
  let current: SeededDiceState = start;
  return {
    roll(sides: number): number {
      assertSides(sides);
      const step = mulberry32Step(current.state);
      current = { ...current, state: step.state, rollCount: current.rollCount + 1 };
      return 1 + Math.floor(step.unit * sides);
    },
    snapshot: () => current,
  };
}
