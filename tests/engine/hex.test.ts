import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import {
  ALL_DIRECTIONS,
  formatHexId,
  hasLineOfSight,
  hexDistance,
  hexNeighbor,
  hexRay,
  isInBoard,
  oppositeDirection,
  parseHexId,
  relativeBearing,
  turnDirection,
} from '../../src/engine/hex';

const directionArb = fc.constantFrom(...ALL_DIRECTIONS);
const hexArb = fc.record({
  q: fc.integer({ min: -9, max: 9 }),
  r: fc.integer({ min: -9, max: 9 }),
});

describe('hex', () => {
  it('vecino por arista: 1 N, 3 SE (dudas nº 2)', () => {
    const e5 = parseHexId('E5');
    expect(formatHexId(hexNeighbor(e5, 1))).toBe('E4');
    expect(formatHexId(hexNeighbor(e5, 4))).toBe('E6');
    expect(formatHexId(hexNeighbor(parseHexId('B5'), 2))).toBe('C5');
    expect(formatHexId(hexNeighbor(parseHexId('A6'), 3))).toBe('B6');
  });

  it('la ruta de la misión 1 son hexes contiguos', () => {
    const ids = ['A6', 'B6', 'C7', 'D7', 'E8', 'F8', 'F9', 'F10'].map(parseHexId);
    const gaps = ids.slice(1).map((hex, i) => hexDistance(hex, ids[i] as never));
    expect(gaps.every((gap) => gap === 1)).toBe(true);
  });

  it('propiedades: id <-> hex, opuesto y giro', () => {
    fc.assert(
      fc.property(hexArb, directionArb, (hex, dir) => {
        const there = hexNeighbor(hex, dir);
        expect(hexNeighbor(there, oppositeDirection(dir))).toEqual(hex);
        expect(hexDistance(hex, there)).toBe(1);
        expect(turnDirection(turnDirection(dir, 'left'), 'right')).toBe(dir);
      }),
      { numRuns: 100 },
    );
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 8 }),
        fc.integer({ min: 1, max: 10 }),
        (c, row) => {
          const id = `${String.fromCharCode(65 + c)}${row}`;
          expect(formatHexId(parseHexId(id))).toBe(id);
          expect(isInBoard(parseHexId(id), { cols: 9, rows: 10 })).toBe(true);
        },
      ),
      { numRuns: 100 },
    );
  });

  it('rayo y distancia coinciden', () => {
    const ray = hexRay(parseHexId('E5'), 1, 3);
    expect(ray.map(formatHexId)).toEqual(['E4', 'E3', 'E2']);
    expect(hexDistance(parseHexId('E5'), parseHexId('E2'))).toBe(3);
  });

  it('rumbo relativo: directo 0, contrario 180, derecha positivo', () => {
    const from = parseHexId('E5');
    expect(relativeBearing(from, parseHexId('E2'), 1)).toBe(0);
    expect(relativeBearing(from, parseHexId('E2'), 4)).toBe(180);
    expect(relativeBearing(from, parseHexId('E2'), 6)).toBeGreaterThan(0);
  });

  it('la tierra bloquea la visión; adyacentes siempre se ven', () => {
    const land = parseHexId('E4');
    const isLand = (h: { q: number; r: number }) => h.q === land.q && h.r === land.r;
    expect(hasLineOfSight(parseHexId('E5'), parseHexId('E3'), isLand)).toBe(false);
    expect(hasLineOfSight(parseHexId('E5'), parseHexId('E4'), isLand)).toBe(true);
    expect(hasLineOfSight(parseHexId('E5'), parseHexId('E3'), () => false)).toBe(true);
  });

  it('propiedad: la visión es recíproca', () => {
    const isLand = (h: { q: number; r: number }) => (h.q + h.r * 3) % 7 === 0;
    fc.assert(
      fc.property(hexArb, hexArb, (a, b) => {
        fc.pre(hexDistance(a, b) <= 3);
        expect(hasLineOfSight(a, b, isLand)).toBe(hasLineOfSight(b, a, isLand));
      }),
      { numRuns: 100 },
    );
  });
});
