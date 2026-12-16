import { logEvent } from '../../../engine';
import type { DetectionLevel, GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { updateUboat } from './updateUboat';

/** Sube un nivel de DL a un U-Boat (p. 9, 19). Un DL3 no cambia. Sigue sumergido. */
export function promoteUboat(state: GameState, uboatId: string, why: string): GameState {
  const uboat = state.uboats.find((u) => u.id === uboatId);
  if (!uboat || uboat.dl === 3) return state;
  const dl = (uboat.dl + 1) as DetectionLevel;
  const moved = updateUboat(state, { ...uboat, dl });
  return logEvent(moved, RULES.detection, `${uboatId} rises to DL${dl} (${why})`);
}
