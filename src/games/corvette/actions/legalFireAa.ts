import { hexDistance } from '../../../engine/hex';
import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { aaDiceCount } from './aaDiceCount';
import { canAfford } from './canAfford';

/** FIRE AA (p. 14): contra un Heinkel a Rango 0-2 (siempre hay visión) y con algún AA sano. */
export function legalFireAa(state: GameState): readonly Action[] {
  if (aaDiceCount(state.corvette) === 0) return [];
  if (!canAfford(state, state.data.tables.costs.aa)) return [];
  return state.planes
    .filter((p) => hexDistance(state.corvette.hex, p.hex) <= 2)
    .map((p): Action => ({ type: 'FIRE_AA', targetId: p.id }));
}
