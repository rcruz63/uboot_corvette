import { hexNeighbor } from '../../../engine/hex';
import type { GameState, Plane } from '../state.types';
import { RULES } from '../ruleRefs';
import { isOnBoard } from '../core/isOnBoard';
import { logEvent } from '../core/logEvent';
import { updatePlane } from '../core/updatePlane';

/** Avanza 2 hexes (cualquier hex, también tierra y barcos). Si sale del mapa se retira (p. 22). */
export function flyBomberForward(state: GameState, plane: Plane): GameState {
  const hex = hexNeighbor(hexNeighbor(plane.hex, plane.facing), plane.facing);
  if (!isOnBoard(state, hex)) {
    const gone = { ...state, planes: state.planes.filter((p) => p.id !== plane.id) };
    return logEvent(gone, RULES.bombers, `${plane.id} leaves the map`);
  }
  return logEvent(
    updatePlane(state, { ...plane, hex }),
    RULES.bombers,
    `${plane.id} flies 2 hexes`,
  );
}
