import type { Direction } from '../../../engine/hex';
import { logEvent } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';

/** Preparación (p. 8): el jugador elige la orientación de la corbeta y empieza el turno 1. */
export function applySetup(state: GameState, facing: Direction): GameState {
  const ready = {
    ...state,
    phase: 'detection' as const,
    corvette: { ...state.corvette, facing },
  };
  return logEvent(ready, RULES.setup, `Corvette starts facing ${facing}`);
}
