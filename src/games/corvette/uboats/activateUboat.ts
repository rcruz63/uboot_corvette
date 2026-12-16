import { logEvent, rollDice, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { runUboatDie } from './runUboatDie';

/**
 * Activa un U-Boat DL1-3 (p. 17): 3d6 (2d6 dañado, aunque actúe según su DL real, dudas nº 11).
 * Los dados se resuelven de menor a mayor, cada uno con la situación del momento; un dado que
 * no se puede aplicar se descarta y nunca se repite una tirada (p. 17).
 */
export function activateUboat(state: GameState, dice: Dice, uboatId: string): GameState {
  const uboat = state.uboats.find((u) => u.id === uboatId);
  if (!uboat || state.status !== 'playing') return state;
  const roll = rollDice(state, dice, uboat.damaged ? 2 : 3, 6, `${uboatId} activation`);
  const sorted = [...roll.values].sort((a, b) => a - b);
  const text = `${uboatId} (DL${uboat.dl}) dice ${sorted.join(',')}`;
  const logged = logEvent(roll.state, RULES.uboats, text, roll.record);
  return sorted.reduce((current, v) => runUboatDie(current, dice, uboatId, v), logged);
}
