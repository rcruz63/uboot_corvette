import type { Dice } from '../../../engine';
import { hexNeighbor, turnDirection } from '../../../engine/hex';
import type { GameState, Plane } from '../state.types';
import { RULES } from '../ruleRefs';
import { isOnBoard } from '../core/isOnBoard';
import { logEvent } from '../core/logEvent';
import { updatePlane } from '../core/updatePlane';
import { chooseTurnSide } from '../enemy/chooseTurnSide';

/**
 * Giro del B24 (p. 22): solo con DL 2-3, una arista hacia el U-Boat. El Ancla no cuenta.
 * En su mismo hex solo gira (al azar) si delante está fuera del mapa.
 */
export function turnBomber(state: GameState, dice: Dice, plane: Plane): GameState {
  if (state.detection < 2) return state;
  const offMap = !isOnBoard(state, hexNeighbor(plane.hex, plane.facing));
  const choice = chooseTurnSide(state, dice, plane, state.sub.hex, offMap, plane.id);
  if (choice.side === null) return choice.state;
  const facing = turnDirection(plane.facing, choice.side);
  return logEvent(
    updatePlane(choice.state, { ...plane, facing }),
    RULES.bombers,
    `${plane.id} turns ${choice.side}`,
  );
}
