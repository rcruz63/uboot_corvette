import { logEvent, lookupRange, rollDice, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { sumOf } from '../core/sumOf';
import { applyCorvetteDamage } from './applyCorvetteDamage';

/** Un impacto en la corbeta (p. 16): 2d6 (suma) en su tabla de daño. */
export function damageCorvette(state: GameState, dice: Dice, source: string): GameState {
  if (state.status !== 'playing') return state;
  const roll = rollDice(state, dice, 2, 6, `Corvette damage (${source})`);
  const total = sumOf(roll.values);
  const result = lookupRange(roll.state.data.tables.shipDamage.corvette, total);
  const text = `${source}: damage roll ${total} = ${result}`;
  const logged = logEvent(roll.state, RULES.shipDamage, text, roll.record);
  return applyCorvetteDamage(logged, dice, result);
}
