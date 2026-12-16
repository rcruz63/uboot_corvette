import { lookupRange, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { addHullDamage } from '../core/addHullDamage';
import { logEvent } from '../../../engine';
import { rollDice, type RollResult } from '../../../engine';
import { applyCriticalHit } from './applyCriticalHit';
import { applyGeneralDamage } from './applyGeneralDamage';
import { killCrew } from './killCrew';

// Si el valor ya viene tirado (carga de profundidad de destructor: 2d6, el menor) no se vuelve a tirar.
function damageRoll(
  state: GameState,
  dice: Dice,
  source: string,
  given?: number,
): RollResult<GameState> {
  const purpose = `U-Boat damage (${source})`;
  if (given === undefined) return rollDice(state, dice, 1, 6, purpose);
  return { state, values: [given], record: { sides: 6, values: [given], purpose } };
}

/** Tabla de daño al U-Boat (p. 18-19): crítico, casco, daño general o tripulación. */
export function damageUboat(
  state: GameState,
  dice: Dice,
  source: string,
  given?: number,
): GameState {
  const roll = damageRoll(state, dice, source, given);
  const result = lookupRange(
    roll.state.data.tables.uboatDamage.main,
    roll.values[0] as number,
  );
  const note = (text: string) =>
    logEvent(roll.state, RULES.uboatDamage, text, roll.record);
  switch (result) {
    case 'critical':
      return applyCriticalHit(note('Critical hit'), dice);
    case 'hull':
      return addHullDamage(note('Hull damage'), 1);
    case 'general':
      return applyGeneralDamage(note('General damage'), dice);
    case 'crew':
      return killCrew(note('Crew casualty'), dice);
  }
}
