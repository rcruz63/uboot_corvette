import { logEvent } from '../../../engine';
import type { RepairTarget } from '../action.types';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { repairCost } from './repairCost';
import { spendAp } from './spendAp';

function repaired(state: GameState, target: RepairTarget): GameState['corvette'] {
  const { corvette } = state;
  if (target === 'gun') return { ...corvette, gunDamaged: false };
  if (target === 'engine') return { ...corvette, engineDamaged: false };
  const aa: [boolean, boolean] = [corvette.aaDamaged[0], corvette.aaDamaged[1]];
  aa[target === 'aa1' ? 0 : 1] = false;
  return { ...corvette, aaDamaged: aa };
}

/** REPAIR (p. 14): 4 AP (6 sin Ingeniero) arreglan una cosa; el casco no se repara. */
export function applyRepair(state: GameState, target: RepairTarget): GameState {
  const paid = spendAp(state, repairCost(state));
  return logEvent(
    { ...paid, corvette: repaired(paid, target) },
    RULES.repair,
    `Repaired: ${target}`,
  );
}
