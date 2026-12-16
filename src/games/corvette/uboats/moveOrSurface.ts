import type { Dice } from '../../../engine';
import type { GameState, UBoat } from '../state.types';
import { moveIfNoLine } from './moveIfNoLine';
import { surfaceUboat } from './surfaceUboat';

/** Dado 4 de un DL3 (p. 17): sano, como el 3; dañado, sale a superficie si puede. */
export function moveOrSurface(state: GameState, dice: Dice, uboat: UBoat): GameState {
  if (!uboat.damaged) return moveIfNoLine(state, dice, uboat);
  return surfaceUboat(state, uboat);
}
