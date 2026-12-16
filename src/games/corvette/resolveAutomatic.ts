import type { Dice } from '../../engine';
import type { GameState } from './state.types';
import { stepAutomatic } from './stepAutomatic';

/**
 * Juega por el enemigo, los mercantes, los Heinkel y los sucesos hasta que el jugador deba
 * decidir (acciones de la fase 3 o elegir un U-Boat). Con dados manuales puede lanzar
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
