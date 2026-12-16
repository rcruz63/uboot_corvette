import type { Dice } from '../../../engine';
import type { GameState, UBoat } from '../state.types';
import { shipsInLines } from '../core/shipsInLines';
import { moveUboatRandom } from './moveUboatRandom';

const FAR = 20;

/**
 * Dado 3 de un DL3 sumergido (p. 17): si no hay un barco en su línea con visión y Rango > 0,
 * se mueve al azar. DUDA-MOTOR-C 3: la "línea" no tiene límite de rango (el de 9 es solo del torpedo).
 */
export function moveIfNoLine(state: GameState, dice: Dice, uboat: UBoat): GameState {
  if (uboat.surfaced) return state;
  if (shipsInLines(state, uboat.hex, FAR).length > 0) return state;
  return moveUboatRandom(state, dice, uboat, true);
}
