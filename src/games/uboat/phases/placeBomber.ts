import type { Dice } from '../../../engine';
import {
  ALL_DIRECTIONS,
  formatHexId,
  hexNeighbor,
  oppositeDirection,
  type Direction,
  type Hex,
} from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { isOnBoard } from '../core/isOnBoard';
import { logEvent } from '../core/logEvent';
import { pickAtRandom } from '../core/pickAtRandom';

interface Ray {
  readonly direction: Direction;
  readonly length: number;
  readonly edge: Hex;
}

function rayToEdge(state: GameState, direction: Direction): Ray {
  let edge = state.sub.hex;
  let length = 0;
  while (isOnBoard(state, hexNeighbor(edge, direction))) {
    edge = hexNeighbor(edge, direction);
    length += 1;
  }
  return { direction, length, edge };
}

/**
 * Suceso "Colocar B24" (p. 22): solo con DL 2-3 y máximo 2 en el mapa (dudas nº 15). Se trazan las
 * 6 líneas desde el U-Boat hasta el borde; la más larga da el hex donde entra, mirando al U-Boat.
 * Empate: al azar entre las más largas (dudas nº 1).
 */
export function placeBomber(state: GameState, dice: Dice): GameState {
  if (!state.data.mission.hasB24 || state.detection < 2 || state.planes.length >= 2) {
    return logEvent(state, RULES.bombers, 'No B24 placed');
  }
  const rays = ALL_DIRECTIONS.map((d) => rayToEdge(state, d));
  const longest = Math.max(...rays.map((r) => r.length));
  const tied = rays.filter((r) => r.length === longest);
  const pick =
    tied.length > 1
      ? pickAtRandom(state, dice, tied, 'B24 entry line')
      : { state, choice: tied[0] as Ray };
  const plane = {
    id: `B${pick.state.nextPlaneNumber}`,
    hex: pick.choice.edge,
    facing: oppositeDirection(pick.choice.direction),
  };
  const next = {
    ...pick.state,
    planes: [...pick.state.planes, plane],
    nextPlaneNumber: pick.state.nextPlaneNumber + 1,
  };
  return logEvent(next, RULES.bombers, `${plane.id} enters at ${formatHexId(plane.hex)}`);
}
