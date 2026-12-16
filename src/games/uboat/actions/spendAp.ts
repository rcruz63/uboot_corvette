import type { GameState } from '../state.types';
import { actionCost, type CostedAction } from './actionCost';

/** Resta el coste de la acción (a la profundidad que tenía al pagarla) de los AP del turno. */
export function spendAp(
  state: GameState,
  action: CostedAction,
  depth = state.sub.depth,
): GameState {
  const cost = actionCost(action, depth) ?? 0;
  return { ...state, ap: Math.max(0, (state.ap ?? 0) - cost) };
}
