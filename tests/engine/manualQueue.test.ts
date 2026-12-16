import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { DiceValueError } from '../../src/engine/DiceValueError';
import { emptyManualQueue } from '../../src/engine/emptyManualQueue';
import { enqueueManualValue } from '../../src/engine/enqueueManualValue';
import { takeManualValue } from '../../src/engine/takeManualValue';

describe('cola de valores manuales', () => {
  it('una cola vacía no da valor: hay que pedirlo al jugador', () => {
    expect(takeManualValue(emptyManualQueue())).toBeUndefined();
  });

  it('rechaza un 7 en un d6 y no muta la cola', () => {
    const queue = emptyManualQueue();
    expect(() => enqueueManualValue(queue, 7, 6)).toThrow(DiceValueError);
    expect(queue.values).toEqual([]);
  });

  it('los valores salen en el orden en que entraron', () => {
    fc.assert(
      fc.property(
        fc.array(fc.integer({ min: 1, max: 6 }), { maxLength: 20 }),
        (input) => {
          const queue = input.reduce(
            (q, v) => enqueueManualValue(q, v, 6),
            emptyManualQueue(),
          );
          const out: number[] = [];
          let rest = queue;
          for (let taken = takeManualValue(rest); taken; taken = takeManualValue(rest)) {
            out.push(taken.value);
            rest = taken.queue;
          }
          expect(out).toEqual(input);
        },
      ),
      { numRuns: 100 },
    );
  });
});
