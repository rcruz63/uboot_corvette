import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { createSeededDice } from '../../src/engine/createSeededDice';
import { DiceValueError } from '../../src/engine/DiceValueError';

function rollMany(dice: { roll(s: number): number }, n: number): number[] {
  return Array.from({ length: n }, () => dice.roll(6));
}

describe('createSeededDice', () => {
  it('es repetible con una semilla conocida', () => {
    expect(rollMany(createSeededDice(1), 5)).toEqual(rollMany(createSeededDice(1), 5));
  });

  it('rechaza dados con menos de 2 caras', () => {
    expect(() => createSeededDice(1).roll(1)).toThrow(DiceValueError);
  });

  it('misma semilla, misma secuencia', () => {
    fc.assert(
      fc.property(fc.integer(), (seed) => {
        expect(rollMany(createSeededDice(seed), 20)).toEqual(
          rollMany(createSeededDice(seed), 20),
        );
      }),
      { numRuns: 100 },
    );
  });

  it('guardar y restaurar no cambia la secuencia', () => {
    fc.assert(
      fc.property(fc.integer(), fc.nat(30), (seed, before) => {
        const original = createSeededDice(seed);
        rollMany(original, before);
        const restored = createSeededDice(
          seed,
          JSON.parse(JSON.stringify(original.snapshot())),
        );
        expect(rollMany(restored, 20)).toEqual(rollMany(original, 20));
      }),
      { numRuns: 100 },
    );
  });

  it('todo d6 está en 1..6 y cuenta las tiradas', () => {
    fc.assert(
      fc.property(fc.integer(), (seed) => {
        const dice = createSeededDice(seed);
        const values = rollMany(dice, 50);
        expect(values.every((v) => v >= 1 && v <= 6)).toBe(true);
        expect(dice.snapshot().rollCount).toBe(50);
      }),
      { numRuns: 100 },
    );
  });
});
