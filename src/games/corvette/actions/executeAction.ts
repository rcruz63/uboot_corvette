import type { Dice } from '../../../engine';
import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { applyChooseUboat } from './applyChooseUboat';
import { applyDeploySmoke } from './applyDeploySmoke';
import { applyDepthCharge } from './applyDepthCharge';
import { applyDetection } from './applyDetection';
import { applyEndPhase } from './applyEndPhase';
import { applyFireAa } from './applyFireAa';
import { applyFireGun } from './applyFireGun';
import { applyMove } from './applyMove';
import { applyRepair } from './applyRepair';
import { applySetup } from './applySetup';
import { applyTurn } from './applyTurn';

/** Ejecuta una acción YA validada como legal. Los dados salen siempre de `dice`. */
export function executeAction(state: GameState, action: Action, dice: Dice): GameState {
  switch (action.type) {
    case 'SETUP':
      return applySetup(state, action.facing);
    case 'MOVE':
      return applyMove(state, dice, action.turn);
    case 'TURN':
      return applyTurn(state, action.side);
    case 'DEPTH_CHARGE':
      return applyDepthCharge(state, dice);
    case 'FIRE_GUN':
      return applyFireGun(state, dice, action.targetId);
    case 'DETECTION':
      return applyDetection(state, dice, action.level, action.targetId);
    case 'REPAIR':
      return applyRepair(state, action.target);
    case 'FIRE_AA':
      return applyFireAa(state, dice, action.targetId);
    case 'DEPLOY_SMOKE':
      return applyDeploySmoke(state, action.hex);
    case 'CHOOSE_UBOAT':
      return applyChooseUboat(state, action.targetId);
    case 'END_PHASE':
      return applyEndPhase(state);
  }
}
