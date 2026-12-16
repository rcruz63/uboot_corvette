import { lookupRange, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { addHullDamage } from '../core/addHullDamage';
import { endGame } from '../core/endGame';
import { logEvent } from '../core/logEvent';
import { rollDice } from '../core/rollDice';
import { applyGeneralDamage } from './applyGeneralDamage';
import { damageTubes } from './damageTubes';

/** Impacto crítico (p. 18-19): destruido, +2 casco, hasta 3 tubos o doble daño general. */
export function applyCriticalHit(state: GameState, dice: Dice): GameState {
  const roll = rollDice(state, dice, 1, 6, 'Critical hit');
  const result = lookupRange(
    roll.state.data.tables.uboatDamage.critical,
    roll.values[0] as number,
  );
  const note = (text: string) =>
    logEvent(roll.state, RULES.uboatDamage, text, roll.record);
  switch (result) {
    case 'destroyed':
      return endGame(note('Critical hit'), 'lost', 'U-Boat destroyed by a critical hit');
    case 'hull2':
      return addHullDamage(note('Critical hit: hull +2'), 2);
    case 'tubes3':
      return damageTubes(note('Critical hit: up to 3 tubes'), dice, 3);
    case 'double': {
      const first = applyGeneralDamage(note('Critical hit: double damage'), dice);
      return first.status === 'playing' ? applyGeneralDamage(first, dice) : first;
    }
  }
}
