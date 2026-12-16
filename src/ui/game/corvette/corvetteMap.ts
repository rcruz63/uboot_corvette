import { formatHexId } from '../../../engine/hex';
import type { GameState } from '../../../games/corvette';
import { tDyn } from '../../i18n/tDyn';
import type { MapView, Token } from '../GameSession.types';

function hexesOf(
  columns: Readonly<Record<string, readonly [number, number]>>,
): readonly string[] {
  return Object.entries(columns).flatMap(([letter, [min, max]]) =>
    Array.from({ length: max - min + 1 }, (_, i) => `${letter}${min + i}`),
  );
}

function tokens(state: GameState): readonly Token[] {
  const own: Token = {
    id: 'C',
    kind: 'corvette',
    hex: formatHexId(state.corvette.hex),
    facing: state.corvette.facing,
    damaged: state.corvette.hull > 0,
    label: tDyn('corvette.token.corvette'),
  };
  const merchants = state.merchants.map((m): Token => ({
    id: m.id,
    kind: 'merchant',
    hex: formatHexId(m.hex),
    facing: m.facing,
    damaged: m.hp < 3,
    label: `${tDyn('corvette.token.merchant')} ${m.id}`,
  }));
  const uboats = state.uboats.map((u): Token => ({
    id: u.id,
    kind: 'uboat',
    hex: formatHexId(u.hex),
    facing: null,
    damaged: u.damaged,
    label: `${tDyn('corvette.token.uboat')} ${u.id} (DL${u.dl}${u.surfaced ? ', superficie' : ''})`,
  }));
  const planes = state.planes.map((p): Token => ({
    id: p.id,
    kind: 'plane',
    hex: formatHexId(p.hex),
    facing: p.facing,
    damaged: false,
    label: `${tDyn('corvette.token.plane')} ${p.id}`,
  }));
  return [own, ...merchants, ...uboats, ...planes];
}

/** Mapa de la misión de Corvette: hexes por columna (el mapa no es rectangular) y fichas. */
export function corvetteMap(state: GameState): MapView {
  const { mission } = state.data;
  const hexes = hexesOf(mission.columns);
  const rows = Math.max(...hexes.map((id) => Number(id.slice(1))));
  return {
    cols: Object.keys(mission.columns).length,
    rows,
    hexes,
    land: mission.land,
    shallow: [],
    anchor: null,
    exit: null,
    target: mission.objective.targetHex,
    routes: mission.merchants.map((m) => m.route),
    tokens: tokens(state),
  };
}
