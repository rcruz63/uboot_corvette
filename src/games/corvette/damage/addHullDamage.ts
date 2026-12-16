import type { GameState } from '../state.types';
import { endGame } from '../core/endGame';

/** Suma daño de casco (p. 16): con 3 marcas la corbeta se hunde (derrota). */
export function addHullDamage(state: GameState, amount: number): GameState {
  const hull = Math.min(3, state.corvette.hull + amount);
  const next = { ...state, corvette: { ...state.corvette, hull } };
  return hull >= 3 ? endGame(next, 'lost', 'The Corvette was sunk') : next;
}
