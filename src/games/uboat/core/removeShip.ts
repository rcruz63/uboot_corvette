import type { GameState } from '../state.types';

export function removeShip(state: GameState, shipId: string): GameState {
  return { ...state, ships: state.ships.filter((s) => s.id !== shipId) };
}
