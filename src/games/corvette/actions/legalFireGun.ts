import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { canAfford } from './canAfford';
import { gunTargets } from './gunTargets';

/** FIRE 4" GUN (p. 13): el cañón debe estar sin daño. */
export function legalFireGun(state: GameState): readonly Action[] {
  if (state.corvette.gunDamaged) return [];
  if (!canAfford(state, state.data.tables.costs.gun)) return [];
  return gunTargets(state).map((u): Action => ({ type: 'FIRE_GUN', targetId: u.id }));
}
