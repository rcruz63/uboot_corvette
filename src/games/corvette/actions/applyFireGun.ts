import { logEvent, rollDice, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { removeUboat } from '../core/removeUboat';
import { spendAp } from './spendAp';

/** FIRE 4" GUN (p. 13): 2d6 (1d6 sin artillero); cualquier dado de 4+ destruye al U-Boat. */
export function applyFireGun(state: GameState, dice: Dice, targetId: string): GameState {
  const paid = spendAp(state, state.data.tables.costs.gun);
  const count = paid.corvette.crew.gunGunner ? 2 : 1;
  const roll = rollDice(paid, dice, count, 6, `4-inch gun vs ${targetId}`);
  const needed = roll.state.data.tables.needs.gun;
  const hit = roll.values.some((v) => v >= needed);
  const text = `${targetId} needs ${needed}+: ${hit ? 'destroyed' : 'miss'}`;
  const logged = logEvent(roll.state, RULES.gun, text, roll.record);
  return hit ? removeUboat(logged, targetId) : logged;
}
