import { hexEquals, hexNeighbor, formatHexId } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { applyForcedDive } from '../core/applyForcedDive';
import { isHexBlocked } from '../core/isHexBlocked';
import { logEvent } from '../core/logEvent';
import { updateShip } from '../core/updateShip';

/**
 * MOVE de un escolta (p. 16): un hex hacia delante si no está bloqueado. Si entra en el hex del
 * U-Boat, se aplica el Forced Dive.
 */
export function moveEscort(state: GameState, shipId: string): GameState {
  const ship = state.ships.find((s) => s.id === shipId);
  if (!ship) return state;
  const ahead = hexNeighbor(ship.hex, ship.facing);
  if (isHexBlocked(state, ahead)) {
    return logEvent(state, RULES.escorts, `${ship.id} cannot move: blocked`);
  }
  const moved = updateShip(state, { ...ship, hex: ahead });
  const logged = logEvent(
    moved,
    RULES.escorts,
    `${ship.id} moves to ${formatHexId(ahead)}`,
  );
  return hexEquals(ahead, state.sub.hex) ? applyForcedDive(logged) : logged;
}
