import {
  createManualDice,
  createSeededDice,
  DiceRequestError,
  type Dice,
} from '../../engine';
import type { DiceSetup, RunOutcome } from './DiceSetup.types';

function countingDice(values: readonly number[]): { dice: Dice; used: () => number } {
  const manual = createManualDice(values);
  let used = 0;
  const dice: Dice = {
    roll(sides, purpose) {
      const value = manual.roll(sides, purpose);
      used += 1;
      return value;
    },
  };
  return { dice, used: () => used };
}

function runAuto<T>(setup: DiceSetup, op: (dice: Dice) => T): RunOutcome<T> {
  const dice = createSeededDice(setup.seeded.seed, setup.seeded);
  const value = op(dice);
  return { kind: 'done', value, dice: { ...setup, seeded: dice.snapshot() } };
}

function runManual<T>(setup: DiceSetup, op: (dice: Dice) => T): RunOutcome<T> {
  const counter = countingDice(setup.queue.values);
  const value = op(counter.dice);
  const rest = setup.queue.values.slice(counter.used());
  return { kind: 'done', value, dice: { ...setup, queue: { values: rest } } };
}

/**
 * Ejecuta una operación del motor con los dados del modo actual. El motor es atómico: con
 * dados manuales, si falta un valor lanza `DiceRequestError` y no cambia nada. Aquí lo
 * convertimos en `need` para que la UI pida el dado y repita la misma operación.
 */
export function runWithDice<T>(setup: DiceSetup, op: (dice: Dice) => T): RunOutcome<T> {
  try {
    return setup.mode === 'auto' ? runAuto(setup, op) : runManual(setup, op);
  } catch (error) {
    if (!(error instanceof DiceRequestError)) throw error;
    return { kind: 'need', request: { sides: error.sides, purpose: error.purpose } };
  }
}
