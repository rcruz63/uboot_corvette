import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import { createSeededDice } from '../../../src/engine';
import {
  applyAction,
  createGame,
  restoreState,
  serializeState,
} from '../../../src/games/corvette';
import { syntheticData, syntheticWith } from '../../fixtures/corvette/syntheticData';
import { playRandom } from './playRandom';

const data = syntheticData();
// Misión larga: sin mercantes, muchos U-Boats y dos Heinkel, para que las partidas no acaben pronto.
const longGame = syntheticWith({
  merchants: [],
  objective: { kind: 'destroyAll', targetHex: null },
  dl0: 6,
  maxUboats: 6,
  uboats: [
    { hex: 'D8', dl: 3 },
    { hex: 'F4', dl: 2 },
    { hex: 'C6', dl: 1 },
  ],
  heinkel: [
    { hex: 'A1', facing: 3 },
    { hex: 'H10', facing: 6 },
  ],
});

const picksArb = fc.array(fc.nat({ max: 1000 }), { minLength: 1, maxLength: 150 });
const seedArb = fc.integer({ min: 1, max: 2 ** 30 });

describe('propiedades del motor de Corvette', () => {
  it('nunca se ofrece una acción ilegal y el estado nunca queda inválido', () => {
    fc.assert(
      fc.property(seedArb, picksArb, (seed, picks) => void playRandom(data, seed, picks)),
      { numRuns: 100 },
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

  it('una acción fuera de legalActions siempre se rechaza', () => {
    fc.assert(
      fc.property(seedArb, picksArb, (seed, picks) => {
        const state = playRandom(data, seed, picks);
        const bogus = { type: 'REPAIR', target: 'engine' } as const;
        const hurt = { ...state, corvette: { ...state.corvette, engineDamaged: false } };
        expect(applyAction(hurt, bogus, createSeededDice(seed)).ok).toBe(false);
      }),
      { numRuns: 100 },
    );
  });
});

describe('propiedades en una partida larga', () => {
  it('estado válido, determinismo y guardado en 200 acciones', () => {
    const longPicks = fc.array(fc.nat({ max: 1000 }), { minLength: 150, maxLength: 250 });
    fc.assert(
      fc.property(seedArb, longPicks, (seed, picks) => {
        const a = playRandom(longGame, seed, picks);
        expect(serializeState(a)).toBe(serializeState(playRandom(longGame, seed, picks)));
        expect(restoreState(serializeState(a), longGame)).toEqual(a);
      }),
      { numRuns: 100 },
    );
  });
});

describe('partidas guardadas corruptas', () => {
  it('restoreState rechaza un JSON con casco fuera de rango', () => {
    const saved = JSON.parse(serializeState(createGame(data, 1)));
    saved.corvette.hull = 9;
    expect(() => restoreState(JSON.stringify(saved), data)).toThrow();
  });
});
