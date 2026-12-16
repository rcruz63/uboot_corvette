import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { endGame } from './endGame';
import { enforceHullDepth } from './enforceHullDepth';
import { logEvent } from '../../../engine';

/** Suma marcas de casco (p. 16, 25). Con 4 el U-Boat se hunde; si no, sube a lo permitido. */
export function addHullDamage(state: GameState, amount: number): GameState {
  const hull = Math.min(4, state.sub.hull + amount);
  const marked = logEvent(
    { ...state, sub: { ...state.sub, hull } },
    RULES.hullDamage,
    `Hull damage +${amount}: ${hull}/4`,
  );
  if (hull >= 4) return endGame(marked, 'lost', 'Hull destroyed (4 damage marks)');
  return enforceHullDepth(marked);
}
