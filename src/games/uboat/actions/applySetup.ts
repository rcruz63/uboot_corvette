import type { Direction } from '../../../engine/hex';
import type { Depth } from '../data/data.types';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { logEvent } from '../core/logEvent';

/** Preparación (p. 8): el jugador elige orientación y profundidad del U-Boat (salvo nota de misión). */
export function applySetup(state: GameState, facing: Direction, depth: Depth): GameState {
  const ready = {
    ...state,
    phase: 'uboat' as const,
    sub: { ...state.sub, facing, depth },
  };
  return logEvent(ready, RULES.setup, `U-Boat starts facing ${facing} at ${depth}`);
}
