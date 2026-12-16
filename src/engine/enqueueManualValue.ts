import type { ManualQueue } from './dice.types';
import { assertSides } from './assertSides';
import { DiceValueError } from './DiceValueError';

// Valida contra las caras del dado: un 7 en un d6 es un error de tecleo, no una tirada.
export function enqueueManualValue(
  queue: ManualQueue,
  value: number,
  sides: number,
): ManualQueue {
  assertSides(sides);
  if (!Number.isInteger(value) || value < 1 || value > sides) {
    throw new DiceValueError(`Valor ${value} fuera de 1..${sides}`);
  }
  return { values: [...queue.values, value] };
}
