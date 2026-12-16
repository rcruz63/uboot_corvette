import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { depthFromRank, depthRank } from './depthRank';
import { endGame } from './endGame';
import { logEvent } from '../../../engine';
import { maxRankForHull } from './maxRankForHull';
import { shipAt } from './shipAt';

/**
 * Tras un daño de casco el U-Boat sube de inmediato a la profundidad permitida, sin penalización.
 * Si hay un barco encima no puede pasar de Medio y queda destruido (p. 16, 24).
 */
export function enforceHullDepth(state: GameState): GameState {
  const allowed = maxRankForHull(state.sub.hull);
  if (depthRank(state.sub.depth) <= allowed) return state;
  if (allowed < 2 && shipAt(state, state.sub.hex)) {
    return endGame(state, 'lost', 'Hull damage forces a rise but a ship is overhead');
  }
  const depth = depthFromRank(allowed);
  const next = { ...state, sub: { ...state.sub, depth } };
  return logEvent(next, RULES.hullDamage, `Forced to rise to ${depth}`);
}
