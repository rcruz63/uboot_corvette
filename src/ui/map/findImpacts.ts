import type { MapView, Token } from '../game/GameSession.types';

function isOnEdge(hex: string, map: MapView): boolean {
  const col = hex.charCodeAt(0) - 65;
  const row = Number(hex.slice(1));
  return col === 0 || col === map.cols - 1 || row === 1 || row === map.rows;
}

function leftTheMap(token: Token, map: MapView): boolean {
  const routeEnds = map.routes.map((route) => route[route.length - 1]);
  return (
    token.hex === map.exit || routeEnds.includes(token.hex) || isOnEdge(token.hex, map)
  );
}

/**
 * Fichas que acaban de recibir un impacto: pasan a dañadas, o desaparecen sin haber salido por
 * un borde del mapa (hundidas o derribadas). Es solo presentación: el motor ya aplicó la regla.
 */
export function findImpacts(
  before: readonly Token[],
  after: readonly Token[],
  map: MapView,
): readonly Token[] {
  const now = new Map(after.map((token) => [token.id, token]));
  return before.filter((old) => {
    const current = now.get(old.id);
    if (current) return current.damaged && !old.damaged;
    return !leftTheMap(old, map);
  });
}
