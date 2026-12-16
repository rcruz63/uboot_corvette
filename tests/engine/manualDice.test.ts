import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import {
  createManualDice,
  DiceRequestError,
  DiceValueError,
  lookupRange,
} from '../../src/engine';

describe('createManualDice', () => {
  it('consume los valores en orden y pide el siguiente con su motivo', () => {
    const dice = createManualDice([3, 5]);
    expect(dice.roll(6, 'AP')).toBe(3);
    expect(dice.roll(6, 'AP')).toBe(5);
    expect(() => dice.roll(6, 'daño')).toThrow(DiceRequestError);
  });

  it('rechaza un valor fuera de las caras', () => {
    expect(() => createManualDice([7]).roll(6)).toThrow(DiceValueError);
  });

  it('propiedad: devuelve exactamente lo introducido', () => {
    fc.assert(
      fc.property(
        fc.array(fc.integer({ min: 1, max: 6 }), { maxLength: 20 }),
        (values) => {
          const dice = createManualDice(values);
          expect(values.map(() => dice.roll(6))).toEqual(values);
        },
      ),
      { numRuns: 100 },
    );
  });
});

describe('lookupRange', () => {
  const rows = [
    { from: 1, to: 2, result: 'a' },
    { from: 3, to: 6, result: 'b' },
  ];
  it('encuentra la fila y falla si hay hueco', () => {
    expect(lookupRange(rows, 2)).toBe('a');
    expect(lookupRange(rows, 6)).toBe('b');
    expect(() => lookupRange(rows, 7)).toThrow(RangeError);
  });
});
