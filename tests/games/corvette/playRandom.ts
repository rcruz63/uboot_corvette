import { expect } from 'vitest';
import { createSeededDice } from '../../../src/engine';
import {
  applyAction,
  createGame,
  legalActions,
  resolveAutomatic,
  stateInvariants,
} from '../../../src/games/corvette';
import type { GameData, GameState } from '../../../src/games/corvette';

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
    const endIt = pick % 5 === 0 ? legal.find((a) => a.type === 'END_PHASE') : undefined;
    const action = endIt ?? (legal[pick % legal.length] as (typeof legal)[number]);
    const result = applyAction(state, action, dice);
    expect(result.ok).toBe(true);
    state = result.ok ? result.state : state;
  }
  return state;
}
