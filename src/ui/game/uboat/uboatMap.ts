import { formatHexId } from '../../../engine/hex';
import type { GameState } from '../../../games/uboat';
import type { MapView, Token } from '../GameSession.types';
import { tDyn } from '../../i18n/tDyn';

function shipToken(ship: GameState['ships'][number]): Token {
  return {
    id: ship.id,
    kind: ship.kind,
    hex: formatHexId(ship.hex),
    facing: ship.facing,
    damaged: ship.damaged,
    label: `${tDyn(`uboat.token.${ship.kind}`)} ${ship.id}`,
  };
}

function planeToken(plane: GameState['planes'][number]): Token {
  return {
    id: plane.id,
    kind: 'plane',
    hex: formatHexId(plane.hex),
    facing: plane.facing,
    damaged: false,
    label: `${tDyn('uboat.token.plane')} ${plane.id}`,
  };
}

function submarineToken(state: GameState): Token {
  return {
    id: 'U',
    kind: 'uboat',
    hex: formatHexId(state.sub.hex),
    facing: state.sub.facing,
    damaged: state.sub.hull > 0,
    label: `${tDyn('uboat.token.uboat')} (${tDyn(`uboat.depth.${state.sub.depth}`)})`,
  };
}

/** Mapa de la misión con las fichas actuales. Todo sale del estado: la UI no calcula reglas. */
export function uboatMap(state: GameState): MapView {
  const { mission } = state.data;
  return {
    cols: mission.board.cols,
    rows: mission.board.rows,
    land: mission.land,
    shallow: mission.shallow,
    anchor: mission.anchor,
    exit: mission.uboatExit,
    target: mission.targetHex,
    routes: state.ships
      .filter((s) => s.route.length > 0)
      .map((s) => s.route.map(formatHexId)),
    tokens: [
      submarineToken(state),
      ...state.ships.map(shipToken),
      ...state.planes.map(planeToken),
    ],
  };
}
