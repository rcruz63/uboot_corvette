import type { GameState, UBoat } from '../state.types';

/** Sustituye un U-Boat por su versión nueva (estado inmutable). */
export function updateUboat(state: GameState, uboat: UBoat): GameState {
  return { ...state, uboats: state.uboats.map((u) => (u.id === uboat.id ? uboat : u)) };
}
