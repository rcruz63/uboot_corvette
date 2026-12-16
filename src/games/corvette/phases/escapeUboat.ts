import { logEvent, pickAtRandom, type Dice } from '../../../engine';
import { hexDistance } from '../../../engine/hex';
import type { DetectionLevel, GameState, UBoat } from '../state.types';
import { RULES } from '../ruleRefs';
import { updateUboat } from '../core/updateUboat';

function farthest(state: GameState, dl: DetectionLevel): readonly UBoat[] {
  const pool = state.uboats.filter((u) => u.dl === dl && !u.damaged);
  const far = Math.max(...pool.map((u) => hexDistance(state.corvette.hex, u.hex)));
  return pool.filter((u) => hexDistance(state.corvette.hex, u.hex) === far);
}

function lower(state: GameState, uboat: UBoat): GameState {
  if (uboat.dl === 1) {
    const gone = {
      ...state,
      uboats: state.uboats.filter((u) => u.id !== uboat.id),
      dl0: state.dl0 + 1,
    };
    return logEvent(gone, RULES.events, `${uboat.id} withdraws: DL0 track +1`);
  }
  const dl = (uboat.dl - 1) as DetectionLevel;
  return logEvent(
    updateUboat(state, { ...uboat, dl }),
    RULES.events,
    `${uboat.id} drops to DL${dl}`,
  );
}

/**
 * "U-Boat escapes Detection" (p. 24): el U-Boat sin daño más lejano de la corbeta con ese DL
 * baja un nivel; un DL1 se retira y el track DL0 sube 1. Empate: al azar.
 */
export function escapeUboat(state: GameState, dice: Dice, dl: DetectionLevel): GameState {
  const tied = farthest(state, dl);
  if (tied.length === 0)
    return logEvent(state, RULES.events, `No undamaged DL${dl} U-Boat: no effect`);
  if (tied.length === 1) return lower(state, tied[0] as UBoat);
  const pick = pickAtRandom(state, dice, tied, 'Escaping U-Boat', RULES.randomChoice);
  return lower(pick.state, pick.choice);
}
