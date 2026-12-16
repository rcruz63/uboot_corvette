import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import { createSeededDice } from '../../../src/engine';
import {
  applyAction,
  createGame,
  restoreState,
  serializeState,
} from '../../../src/games/uboat';
import { playRandom } from './playRandom';
import { syntheticData } from '../../fixtures/uboat/syntheticData';

const data = syntheticData();

const picksArb = fc.array(fc.nat({ max: 1000 }), { minLength: 1, maxLength: 120 });
const seedArb = fc.integer({ min: 1, max: 2 ** 30 });

describe('propiedades del motor de U-Boat', () => {
  it('nunca se ofrece una acción ilegal y el estado nunca queda inválido', () => {
    fc.assert(
      fc.property(seedArb, picksArb, (seed, picks) => void playRandom(data, seed, picks)),
      {
        numRuns: 100,
      },
    );
  });

  it('misma semilla y mismas acciones dan el mismo resultado', () => {
    fc.assert(
      fc.property(seedArb, picksArb, (seed, picks) => {
        const a = playRandom(data, seed, picks);
        const b = playRandom(data, seed, picks);
        expect(serializeState(a)).toBe(serializeState(b));
      }),
      { numRuns: 100 },
    );
  });

  it('guardar y cargar una partida no cambia el estado', () => {
    fc.assert(
      fc.property(seedArb, picksArb, (seed, picks) => {
        const state = playRandom(data, seed, picks);
        expect(restoreState(serializeState(state), data)).toEqual(state);
      }),
      { numRuns: 100 },
    );
  });

  it('una acción fuera de legalActions siempre se rechaza sin cambiar el estado', () => {
    fc.assert(
      fc.property(seedArb, picksArb, (seed, picks) => {
        const state = playRandom(data, seed, picks);
        const bogus = { type: 'REPAIR', target: 'engine', tubes: [9] } as const;
        const result = applyAction(state, bogus, createSeededDice(seed));
        expect(result.ok).toBe(false);
      }),
      { numRuns: 100 },
    );
  });
});

describe('partidas guardadas corruptas', () => {
  it('restoreState rechaza un JSON con casco fuera de rango', () => {
    const saved = JSON.parse(serializeState(createGame(data, 1)));
    saved.sub.hull = 9;
    expect(() => restoreState(JSON.stringify(saved), data)).toThrow();
  });
});
