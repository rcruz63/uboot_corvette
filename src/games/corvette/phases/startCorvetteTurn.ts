import { logEvent, rollDice, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';

/**
 * Inicio de la fase 3 (p. 11-12): 3d6 (2d6 con motor dañado), se toma el más alto y se suma 1
 * con el Capitán vivo.
 */
export function startCorvetteTurn(state: GameState, dice: Dice): GameState {
  const count = state.corvette.engineDamaged ? 2 : 3;
  const roll = rollDice(state, dice, count, 6, 'Action points');
  const best = Math.max(...roll.values);
  const captain = roll.state.corvette.crew.captain ? 1 : 0;
  const ap = best + captain;
  const text = `AP = ${best} + ${captain} (captain) = ${ap}`;
  return logEvent(
    { ...roll.state, ap, smokeUsed: false },
    RULES.actionPoints,
    text,
    roll.record,
  );
}
