import type { RuleRef } from '../../../engine';
import type { DetectionLevel, GameState } from '../state.types';
import { endGame } from './endGame';
import { logEvent } from '../../../engine';

/**
 * Fija el nivel de detección (siempre entre 0 y 3, p. 8) y lo registra. La Misión 8 pierde al
 * llegar a DL 2 o 3 (p. 38), así que se comprueba aquí, en el único sitio donde el DL cambia.
 */
export function setDetection(
  state: GameState,
  wanted: number,
  rule: RuleRef,
  why: string,
): GameState {
  const level = Math.max(0, Math.min(3, wanted)) as DetectionLevel;
  if (level === state.detection) return state;
  const moved = logEvent(
    { ...state, detection: level },
    rule,
    `${why}: DL ${state.detection} -> ${level}`,
  );
  const limit = state.data.mission.loseAtDetection;
  if (limit === null || level < limit) return moved;
  return endGame(moved, 'lost', `Detection level ${level} (mission rule)`);
}
