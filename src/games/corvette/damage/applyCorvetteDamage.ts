import { logEvent, type Dice } from '../../../engine';
import type { CorvetteDamage } from '../data/data.types';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { endGame } from '../core/endGame';
import { addHullDamage } from './addHullDamage';
import { damageAa } from './damageAa';
import { killCrew } from './killCrew';

function breakPart(state: GameState, part: 'engineDamaged' | 'gunDamaged'): GameState {
  const label = part === 'gunDamaged' ? '4-inch gun' : 'engine';
  const already = state.corvette[part];
  const next = { ...state, corvette: { ...state.corvette, [part]: true } };
  return logEvent(
    next,
    RULES.shipDamage,
    already ? `${label} already damaged: no effect` : `${label} damaged`,
  );
}

/** Efecto de una fila de la tabla de daño de la corbeta (p. 16). */
export function applyCorvetteDamage(
  state: GameState,
  dice: Dice,
  result: CorvetteDamage,
): GameState {
  switch (result) {
    case 'sunk':
      return endGame(state, 'lost', 'The Corvette was sunk (damage roll 2)');
    case 'hull2':
      return addHullDamage(state, 2);
    case 'hull1Crew':
      return killCrew(addHullDamage(state, 1), dice);
    case 'hull1Aa':
      return damageAa(addHullDamage(state, 1));
    case 'engine':
      return breakPart(state, 'engineDamaged');
    case 'crew2':
      return killCrew(killCrew(state, dice), dice);
    case 'aa':
      return damageAa(state);
    case 'gun':
      return breakPart(state, 'gunDamaged');
    case 'crew':
      return killCrew(state, dice);
  }
}
