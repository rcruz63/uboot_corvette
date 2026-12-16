import { hexDistance } from '../../../engine/hex';
import type { EscortSlot, GameState } from '../state.types';

/** Escoltas (corbetas y destructores) con su distancia al U-Boat al empezar la fase 4 (p. 15). */
export function buildEscortQueue(state: GameState): readonly EscortSlot[] {
  return state.ships
    .filter((ship) => ship.kind !== 'merchant')
    .map((ship) => ({ id: ship.id, distance: hexDistance(ship.hex, state.sub.hex) }))
    .sort((a, b) => a.distance - b.distance);
}
