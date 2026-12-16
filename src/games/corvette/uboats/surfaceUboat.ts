import { logEvent } from '../../../engine';
import { hexEquals } from '../../../engine/hex';
import type { GameState, UBoat } from '../state.types';
import { RULES } from '../ruleRefs';
import { shipViews } from '../core/shipViews';
import { updateUboat } from '../core/updateUboat';

/**
 * Un U-Boat dañado sale a superficie como DL3 dañado (p. 17-19, dado 4) si no comparte hex con
 * un barco. Un DL3 sano o ya en superficie no hace nada (vídeo 47:10-47:27).
 */
export function surfaceUboat(state: GameState, uboat: UBoat): GameState {
  const shared = shipViews(state).some((s) => hexEquals(s.hex, uboat.hex));
  if (!uboat.damaged || uboat.surfaced || shared) {
    return logEvent(state, RULES.uboatDl12, `${uboat.id} stays: no surfacing`);
  }
  const risen = updateUboat(state, { ...uboat, dl: 3, surfaced: true });
  return logEvent(risen, RULES.uboatDl12, `${uboat.id} surfaces as a damaged DL3`);
}
