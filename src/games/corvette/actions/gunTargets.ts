import { hexDistance } from '../../../engine/hex';
import type { GameState, UBoat } from '../state.types';
import { canSee } from '../core/canSee';
import { inGunArc } from '../core/gunArc';

/** U-Boats DL3 en superficie en el arco frontal, con visión y Rango 1-3 (p. 13). */
export function gunTargets(state: GameState): readonly UBoat[] {
  const { corvette } = state;
  return state.uboats.filter((u) => {
    const range = hexDistance(corvette.hex, u.hex);
    const inReach = range >= 1 && range <= 3;
    return (
      u.surfaced &&
      inReach &&
      inGunArc(corvette, u.hex) &&
      canSee(state, corvette.hex, u.hex)
    );
  });
}
