import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { affordableCost } from './canAfford';
import { combinations } from './combinations';

/**
 * FIRE TORPS (p. 12): 1-3 torpedos de los tubos delanteros (1-4) cargados, o 1 del trasero (5).
 * Una acción dispara de delante o de atrás, no de ambos.
 */
export function legalFireTorps(state: GameState): readonly Action[] {
  if (affordableCost(state, 'FIRE_TORPS') === undefined) return [];
  const loaded = state.sub.tubes.flatMap((t, i) => (t === 'loaded' ? [i + 1] : []));
  const bow = loaded.filter((n) => n <= 4);
  const bowShots = [1, 2, 3]
    .filter((n) => n <= bow.length)
    .flatMap((n) => combinations(bow, n))
    .map((tubes): Action => ({ type: 'FIRE_TORPS', end: 'bow', tubes }));
  const stern: Action[] = loaded.includes(5)
    ? [{ type: 'FIRE_TORPS', end: 'stern', tubes: [5] }]
    : [];
  return [...bowShots, ...stern];
}
