import type { Dice } from '../../../engine';
import { hexNeighbor, parseHexId, turnDirection } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { isHexBlocked } from '../core/isHexBlocked';
import { logEvent } from '../core/logEvent';
import { updateShip } from '../core/updateShip';
import { chooseTurnSide } from './chooseTurnSide';

/**
 * TURN de un escolta (p. 17): una arista. Con DL 0-1 hacia el Ancla, con DL 2-3 hacia el U-Boat.
 * "Bloqueado" = el hex de delante es tierra, fuera del mapa u otro barco (el U-Boat no bloquea).
 */
export function turnEscort(state: GameState, dice: Dice, shipId: string): GameState {
  const ship = state.ships.find((s) => s.id === shipId);
  if (!ship) return state;
  const target =
    state.detection <= 1 ? parseHexId(state.data.mission.anchor) : state.sub.hex;
  const blocked = isHexBlocked(state, hexNeighbor(ship.hex, ship.facing));
  const choice = chooseTurnSide(state, dice, ship, target, blocked, ship.id);
  if (choice.side === null) {
    return logEvent(choice.state, RULES.escortTurn, `${ship.id} does not turn`);
  }
  const facing = turnDirection(ship.facing, choice.side);
  const turned = updateShip(choice.state, { ...ship, facing });
  return logEvent(
    turned,
    RULES.escortTurn,
    `${ship.id} turns ${choice.side} (facing ${facing})`,
  );
}
