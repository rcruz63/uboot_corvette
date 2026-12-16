import { lookupRange, type Dice } from '../../../engine';
import type { GameState, UBoat } from '../state.types';
import { chaseLine } from './chaseLine';
import { fireTorpedoes } from './fireTorpedoes';
import { fireUboatGun } from './fireUboatGun';
import { moveIfNoLine } from './moveIfNoLine';
import { moveOrSurface } from './moveOrSurface';
import { moveUboatRandom } from './moveUboatRandom';
import { surfaceUboat } from './surfaceUboat';

function runDl3(state: GameState, dice: Dice, uboat: UBoat, value: number): GameState {
  const action = lookupRange(state.data.tables.dl3, value);
  switch (action) {
    case 'gunOrRepair':
      return fireUboatGun(state, dice, uboat);
    case 'move':
      return moveUboatRandom(state, dice, uboat, false);
    case 'moveIfNoLine':
      return moveIfNoLine(state, dice, uboat);
    case 'moveOrSurface':
      return moveOrSurface(state, dice, uboat);
    case 'torpedo':
      return fireTorpedoes(state, dice, uboat);
  }
}

function runDl12(state: GameState, dice: Dice, uboat: UBoat, value: number): GameState {
  const action = lookupRange(state.data.tables.dl12, value);
  if (action === 'chase') return chaseLine(state, dice, uboat);
  if (action === 'surface') return surfaceUboat(state, uboat);
  return fireTorpedoes(state, dice, uboat);
}

/** Un dado de activación según el DL que tenga el U-Boat AHORA (p. 17, vídeo 31:14-31:41). */
export function runUboatDie(
  state: GameState,
  dice: Dice,
  uboatId: string,
  value: number,
): GameState {
  const uboat = state.uboats.find((u) => u.id === uboatId);
  if (!uboat || state.status !== 'playing') return state;
  if (uboat.dl === 3) return runDl3(state, dice, uboat, value);
  return runDl12(state, dice, uboat, value);
}
