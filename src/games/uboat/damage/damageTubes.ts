import type { Dice } from '../../../engine';
import type { GameState, TubeState } from '../state.types';
import { RULES } from '../ruleRefs';
import { logEvent } from '../core/logEvent';
import { rollDice } from '../core/rollDice';

/**
 * Daña hasta `count` tubos (p. 19): un d6 por tubo; 1-5 daña ese tubo, 6, repetidos y ya
 * dañados se ignoran. Un tubo cargado dañado pierde su torpedo (dudas nº 6).
 */
export function damageTubes(state: GameState, dice: Dice, count: number): GameState {
  const roll = rollDice(state, dice, count, 6, 'Tubes hit');
  const tubes: TubeState[] = [...roll.state.sub.tubes];
  const hit = roll.values.filter((v) => v <= 5 && tubes[v - 1] !== 'damaged');
  hit.forEach((v) => {
    tubes[v - 1] = 'damaged';
  });
  const names = [...new Set(hit)].join(', ') || 'none';
  const next = { ...roll.state, sub: { ...roll.state.sub, tubes } };
  return logEvent(next, RULES.uboatDamage, `Tubes damaged: ${names}`, roll.record);
}
