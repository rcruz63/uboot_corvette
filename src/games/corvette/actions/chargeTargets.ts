import { hexDistance } from '../../../engine/hex';
import type { GameState, UBoat } from '../state.types';

/** U-Boats DL1-3 a Rango 0-1, salvo los DL3 en superficie (p. 13). Con o sin visión. */
export function chargeTargets(state: GameState): readonly UBoat[] {
  return state.uboats.filter(
    (u) => !u.surfaced && hexDistance(state.corvette.hex, u.hex) <= 1,
  );
}
