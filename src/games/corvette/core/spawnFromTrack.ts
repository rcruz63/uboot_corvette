import { logEvent, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { spawnUboat } from './spawnUboat';

/** Dado 6 de la detección (p. 9): saca un U-Boat del track DL0 a 3 hexes de la corbeta. */
export function spawnFromTrack(state: GameState, dice: Dice): GameState {
  if (state.dl0 === 0)
    return logEvent(state, RULES.detection, 'DL0 track is empty: die lost');
  return spawnUboat(state, dice, state.corvette.hex, 3, 'detection');
}
