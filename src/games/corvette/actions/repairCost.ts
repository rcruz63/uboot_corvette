import type { GameState } from '../state.types';

/** REPAIR cuesta 4 AP, o 6 si murió el Ingeniero (p. 14). */
export function repairCost(state: GameState): number {
  const { costs } = state.data.tables;
  return state.corvette.crew.engineer ? costs.repair : costs.repairNoEngineer;
}
