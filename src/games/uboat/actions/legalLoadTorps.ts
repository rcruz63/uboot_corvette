import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { affordableCost } from './canAfford';
import { combinations } from './combinations';

/**
 * LOAD TORPS (p. 11-12): carga 2 tubos a elegir (1 si el Oficial de Armas murió). Solo se
 * cargan tubos vacíos; si hay menos vacíos que el máximo, se cargan todos los que haya.
 */
export function legalLoadTorps(state: GameState): readonly Action[] {
  if (affordableCost(state, 'LOAD_TORPS') === undefined) return [];
  const empty = state.sub.tubes.flatMap((t, i) => (t === 'empty' ? [i + 1] : []));
  const size = Math.min(state.sub.crew.weapons ? 2 : 1, empty.length);
  if (size === 0) return [];
  return combinations(empty, size).map((tubes): Action => ({
    type: 'LOAD_TORPS',
    tubes,
  }));
}
