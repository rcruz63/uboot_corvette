import type { GameState } from '../state.types';
import { actionCost, type CostedAction } from './actionCost';

/** Coste de la acción a la profundidad actual si el jugador tiene AP para pagarla; si no, `undefined`. */
export function affordableCost(
  state: GameState,
  action: CostedAction,
): number | undefined {
  const cost = actionCost(action, state.sub.depth);
  if (cost === undefined || state.ap === null) return undefined;
  return state.ap >= cost ? cost : undefined;
}
