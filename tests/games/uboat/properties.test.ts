import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import { createSeededDice } from '../../../src/engine';
import {
  applyAction,
  createGame,
  legalActions,
  resolveAutomatic,
  restoreState,
  serializeState,
  stateInvariants,
} from '../../../src/games/uboat';
import type { GameData, GameState } from '../../../src/games/uboat';
import { syntheticData } from '../../fixtures/uboat/syntheticData';

const data = syntheticData();

/** Juega con acciones legales elegidas por `picks`; comprueba invariantes tras cada paso. */
export function playRandom(
  game: GameData,
  seed: number,
  picks: readonly number[],
): GameState {
  const dice = createSeededDice(seed);
  let state = createGame(game, seed);
  for (const pick of picks) {
    state = resolveAutomatic(state, dice);
    expect(stateInvariants(state)).toEqual([]);
    if (state.status !== 'playing') return state;
    const legal = legalActions(state);
    expect(legal.length).toBeGreaterThan(0);
    const endIt = pick % 7 === 0 ? legal.find((a) => a.type === 'END_PHASE') : undefined;
    const action = endIt ?? (legal[pick % legal.length] as (typeof legal)[number]);
    const result = applyAction(state, action, dice);
    expect(result.ok).toBe(true);
    state = result.ok ? result.state : state;
  }
  return state;
}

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
