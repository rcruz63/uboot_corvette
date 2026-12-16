import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { canAfford } from './canAfford';
import { repairCost } from './repairCost';

/** REPAIR (p. 14): el cañón de 4", un AA o el motor; el casco no. */
export function legalRepair(state: GameState): readonly Action[] {
  if (!canAfford(state, repairCost(state))) return [];
  const { corvette } = state;
  const broken: Action[] = [];
  if (corvette.gunDamaged) broken.push({ type: 'REPAIR', target: 'gun' });
  if (corvette.engineDamaged) broken.push({ type: 'REPAIR', target: 'engine' });
  if (corvette.aaDamaged[0]) broken.push({ type: 'REPAIR', target: 'aa1' });
  if (corvette.aaDamaged[1]) broken.push({ type: 'REPAIR', target: 'aa2' });
  return broken;
}
