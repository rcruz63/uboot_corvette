import { logEvent, rollDice, type Dice } from '../../../engine';
import { formatHexId, hexNeighbor, type Direction } from '../../../engine/hex';
import type { GameState, UBoat } from '../state.types';
import { RULES } from '../ruleRefs';
import { isHexBlocked } from '../core/isHexBlocked';
import { isLandHex } from '../core/isLandHex';
import { isOnBoard } from '../core/isOnBoard';
import { updateUboat } from '../core/updateUboat';

/**
 * MOVE de un U-Boat (p. 17-19): 1d6 da la dirección del compass y avanza 1 hex. Tierra y borde
 * lo impiden (dado perdido, sin repetir; vídeo 31:26). `canEnterShip`: un U-Boat sumergido sí
 * puede entrar en el hex de un barco (p. 17, dado 3); el dado 2 de un DL3 no (p. 17).
 */
export function moveUboatRandom(
  state: GameState,
  dice: Dice,
  uboat: UBoat,
  canEnterShip: boolean,
): GameState {
  const roll = rollDice(state, dice, 1, 6, `${uboat.id} move direction`);
  const dir = roll.values[0] as Direction;
  const target = hexNeighbor(uboat.hex, dir);
  const land = !isOnBoard(roll.state, target) || isLandHex(roll.state, target);
  const blocked = land || (!canEnterShip && isHexBlocked(roll.state, target));
  const text = blocked
    ? `${uboat.id} direction ${dir}: cannot move`
    : `${uboat.id} moves ${dir} to ${formatHexId(target)}`;
  const base = blocked ? roll.state : updateUboat(roll.state, { ...uboat, hex: target });
  return logEvent(base, RULES.uboats, text, roll.record);
}
