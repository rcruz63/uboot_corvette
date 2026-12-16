import type { Hex } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { shipViews } from '../core/shipViews';

/** Hex donde está un barco (la corbeta o un mercante); `undefined` si ya no está en el mapa. */
export function hexOfShip(state: GameState, shipId: string): Hex | undefined {
  return shipViews(state).find((s) => s.id === shipId)?.hex;
}
