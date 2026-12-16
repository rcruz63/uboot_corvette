import { logEvent } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';

/** Daña el primer cañón AA sano (p. 16). Si ya estaban los dos dañados, no hay efecto. */
export function damageAa(state: GameState): GameState {
  const { aaDamaged } = state.corvette;
  const index = aaDamaged.findIndex((damaged) => !damaged);
  if (index === -1)
    return logEvent(state, RULES.shipDamage, 'Both AA guns already damaged: no effect');
  const next: [boolean, boolean] = [aaDamaged[0], aaDamaged[1]];
  next[index] = true;
  const hurt = { ...state, corvette: { ...state.corvette, aaDamaged: next } };
  return logEvent(hurt, RULES.shipDamage, `AA gun ${index + 1} damaged`);
}
