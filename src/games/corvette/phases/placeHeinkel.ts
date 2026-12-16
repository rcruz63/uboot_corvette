import { logEvent, pickAtRandom, type Dice } from '../../../engine';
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

interface Ray {
  readonly direction: Direction;
  readonly length: number;
  readonly edge: Hex;
}

function rayToEdge(state: GameState, direction: Direction): Ray {
  let edge = state.corvette.hex;
  let length = 0;
  while (isOnBoard(state, hexNeighbor(edge, direction))) {
    edge = hexNeighbor(edge, direction);
    length += 1;
  }
  return { direction, length, edge };
}

/**
 * Suceso "colocar Heinkel" (p. 24): máximo 2 en el mapa. Se trazan las 6 líneas desde la corbeta
 * hasta el borde; la más larga da el hex donde entra, mirando a la corbeta. Empate: al azar
 * (dudas nº 1; vídeo 54:48). Actúa desde la fase 5 del turno siguiente.
 */
export function placeHeinkel(state: GameState, dice: Dice): GameState {
  if (state.planes.length >= 2)
    return logEvent(state, RULES.events, 'Two Heinkels already on the map');
  const rays = ALL_DIRECTIONS.map((d) => rayToEdge(state, d));
  const longest = Math.max(...rays.map((r) => r.length));
  const tied = rays.filter((r) => r.length === longest);
  const pick =
    tied.length > 1
      ? pickAtRandom(state, dice, tied, 'Heinkel entry line', RULES.randomChoice)
      : { state, choice: tied[0] as Ray };
  const plane = {
    id: `H${pick.state.nextPlaneNumber}`,
    hex: pick.choice.edge,
    facing: oppositeDirection(pick.choice.direction),
  };
  const next = {
    ...pick.state,
    planes: [...pick.state.planes, plane],
    nextPlaneNumber: pick.state.nextPlaneNumber + 1,
  };
  return logEvent(next, RULES.events, `${plane.id} enters at ${formatHexId(plane.hex)}`);
}
