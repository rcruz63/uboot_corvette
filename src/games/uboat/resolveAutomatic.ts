import type { Dice } from '../../engine';
import type { GameState } from './state.types';
import { stepAutomatic } from './stepAutomatic';

/**
 * Juega por el enemigo, los mercantes, los B24 y los sucesos (fases 2-6) y prepara el turno del
 * jugador (paso 0 y AP) hasta que deba decidir. Con dados manuales puede lanzar
 * `DiceRequestError`: nada cambia y se repite la llamada con un valor más.
 */
export function resolveAutomatic(state: GameState, dice: Dice): GameState {
  let current = state;
  for (;;) {
    const next = stepAutomatic(current, dice);
    if (next === current) return current;
    current = next;
  }
}
