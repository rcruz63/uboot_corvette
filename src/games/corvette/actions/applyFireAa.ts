import { logEvent, rollDice, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { removeHeinkel } from '../core/removeHeinkel';
import { aaDiceCount } from './aaDiceCount';
import { spendAp } from './spendAp';

/** FIRE AA (p. 14): 2d6 por cañón sano (1 dado menos sin artillero AA); cualquier 6 lo derriba. */
export function applyFireAa(state: GameState, dice: Dice, targetId: string): GameState {
  const paid = spendAp(state, state.data.tables.costs.aa);
  const roll = rollDice(paid, dice, aaDiceCount(paid.corvette), 6, `AA vs ${targetId}`);
  const needed = roll.state.data.tables.needs.aa;
  const hit = roll.values.some((v) => v >= needed);
  const text = `${targetId} needs ${needed}+: ${hit ? 'shot down' : 'miss'}`;
  const logged = logEvent(roll.state, RULES.aa, text, roll.record);
  return hit ? removeHeinkel(logged, targetId) : logged;
}
