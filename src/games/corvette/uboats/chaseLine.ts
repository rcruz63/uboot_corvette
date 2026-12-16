import type { Dice } from '../../../engine';
import type { GameState, UBoat } from '../state.types';
import { nearestShip } from '../core/nearestShip';
import { moveUboatRandom } from './moveUboatRandom';
import { moveUboatToward } from './moveUboatToward';

const FAR = 20;

/**
 * Dados 1-3 de un DL1 o DL2 (p. 19): busca el barco más cercano en su línea (6 direcciones,
 * dudas nº 23). Ninguno: MOVE al azar. No adyacente: avanza 1 hex hacia él. Adyacente: nada.
 * DUDA-MOTOR-C 6: se permite entrar en un hex con barco al moverse al azar (va sumergido).
 */
export function chaseLine(state: GameState, dice: Dice, uboat: UBoat): GameState {
  const found = nearestShip(state, dice, uboat.hex, FAR, `${uboat.id} nearest ship`);
  if (!found.hit) return moveUboatRandom(found.state, dice, uboat, true);
  if (found.hit.range <= 1) return found.state;
  return moveUboatToward(found.state, uboat, found.hit.dir);
}
