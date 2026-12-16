import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { depthRank } from './depthRank';
import { endGame } from './endGame';
import { isShallowHex } from './isShallowHex';
import { logEvent } from '../../../engine';
import { maxRankForHull } from './maxRankForHull';
import { setDetection } from './setDetection';

/**
 * Un barco entra en el hex del U-Boat (p. 16). En Medio/Profundo no pasa nada. En Superficie o
 * Periscopio baja a Medio, DL +1 y -2 AP el turno siguiente. Si no puede bajar (poco profundo o
 * casco que no aguanta Medio) queda destruido. DUDA-MOTOR 1: el casco dañado cuenta como "no puede".
 */
export function applyForcedDive(state: GameState): GameState {
  if (depthRank(state.sub.depth) >= 2) return state;
  const cannotDive =
    isShallowHex(state, state.sub.hex) || maxRankForHull(state.sub.hull) < 2;
  if (cannotDive) return endGame(state, 'lost', 'Forced Dive impossible (shallow water)');
  const dived = { ...state, sub: { ...state.sub, depth: 'medium' as const } };
  const marked = { ...dived, forcedDivePenalty: true };
  const logged = logEvent(
    marked,
    RULES.forcedDive,
    'Forced Dive to medium, -2 AP next turn',
  );
  return setDetection(logged, logged.detection + 1, RULES.forcedDive, 'Forced Dive');
}
