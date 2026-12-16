import type { Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { depthRank } from '../core/depthRank';
import { logEvent } from '../core/logEvent';
import { rollDice } from '../core/rollDice';
import { setDetection } from '../core/setDetection';

/**
 * Inicio de la fase 1 (p. 9). Paso 0: a Medio DL -1, a Profundo DL -2 (mínimo 0). Paso 1: 3d6
 * (2d6 con motor dañado), el más alto, +1 con Capitán vivo; -2 tras un Forced Dive (p. 16), sin bajar de 0.
 */
export function startUboatTurn(state: GameState, dice: Dice): GameState {
  const relief = Math.max(0, depthRank(state.sub.depth) - 1);
  const cooled = setDetection(
    state,
    state.detection - relief,
    RULES.depthStep0,
    'Depth bonus',
  );
  const count = cooled.sub.engineDamaged ? 2 : 3;
  const roll = rollDice(cooled, dice, count, 6, 'Action points');
  const best = Math.max(...roll.values);
  const captain = roll.state.sub.crew.captain ? 1 : 0;
  const penalty = roll.state.forcedDivePenalty ? 2 : 0;
  const ap = Math.max(0, best + captain - penalty);
  const text = `AP = ${best} + ${captain} (captain) - ${penalty} (forced dive) = ${ap}`;
  const next = { ...roll.state, ap, forcedDivePenalty: false, depthChanged: false };
  return logEvent(next, RULES.actionPoints, text, roll.record);
}
