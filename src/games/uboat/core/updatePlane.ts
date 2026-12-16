import type { GameState, Plane } from '../state.types';

export function updatePlane(state: GameState, plane: Plane): GameState {
  return { ...state, planes: state.planes.map((p) => (p.id === plane.id ? plane : p)) };
}
