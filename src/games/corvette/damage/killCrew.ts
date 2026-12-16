import { logEvent, lookupRange, rollDice, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';

/**
 * Prueba de tripulante KIA (p. 16): 1d6 elige un puesto. Si ya había muerto, no pasa nada y
 * no se repite la tirada ("escape de suerte").
 */
export function killCrew(state: GameState, dice: Dice): GameState {
  const roll = rollDice(state, dice, 1, 6, 'Crew KIA check');
  const role = lookupRange(roll.state.data.tables.crewRoll, roll.values[0] as number);
  const alive = roll.state.corvette.crew[role];
  const crew = { ...roll.state.corvette.crew, [role]: false };
  const text = alive ? `${role} is KIA` : `${role} was already dead: no effect`;
  const next = alive
    ? { ...roll.state, corvette: { ...roll.state.corvette, crew } }
    : roll.state;
  return logEvent(next, RULES.crewKia, text, roll.record);
}
