import { hexDistance } from '../../../engine/hex';
import type { GameState, UBoat } from '../state.types';
import { canSee } from './canSee';

/**
 * U-Boats de un nivel DL a Rango 0-3 y con línea de visión desde la corbeta (p. 9): los que la
 * detección puede subir de nivel.
 */
export function uboatsInReach(state: GameState, dl: 1 | 2): readonly UBoat[] {
  const { hex } = state.corvette;
  return state.uboats.filter(
    (u) => u.dl === dl && hexDistance(hex, u.hex) <= 3 && canSee(state, hex, u.hex),
  );
}
