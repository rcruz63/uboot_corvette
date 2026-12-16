import type { GameState, Ship } from '../state.types';

/** Sustituye un barco por su versión nueva (estado inmutable). */
export function updateShip(state: GameState, ship: Ship): GameState {
  return { ...state, ships: state.ships.map((s) => (s.id === ship.id ? ship : s)) };
}
