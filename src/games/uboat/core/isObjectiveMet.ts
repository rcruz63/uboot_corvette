import type { GameState } from '../state.types';

/** ¿Se cumplió el objetivo de la misión (sin contar la salida del mapa)? (p. 6, 24-43) */
export function isObjectiveMet(state: GameState): boolean {
  const { sinkKinds, targetHex } = state.data.mission;
  const alive = state.ships.some((ship) => sinkKinds.includes(ship.kind));
  return !alive && (targetHex === null || state.targetReached);
}
