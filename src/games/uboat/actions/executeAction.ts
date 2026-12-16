import type { Dice } from '../../../engine';
import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { activateQueuedEscort } from '../enemy/activateQueuedEscort';
import { applyChangeDepth } from './applyChangeDepth';
import { applyEndPhase } from './applyEndPhase';
import { applyFireDeckGun } from './applyFireDeckGun';
import { applyFireTorps } from './applyFireTorps';
import { applyLoadTorps } from './applyLoadTorps';
import { applyMove } from './applyMove';
import { applyRepair } from './applyRepair';
import { applySetup } from './applySetup';
import { applyTurn } from './applyTurn';

/** Ejecuta una acción YA validada como legal. Los dados salen siempre de `dice`. */
export function executeAction(state: GameState, action: Action, dice: Dice): GameState {
  switch (action.type) {
    case 'SETUP':
      return applySetup(state, action.facing, action.depth);
    case 'MOVE':
      return applyMove(state);
    case 'TURN':
      return applyTurn(state, action.side);
    case 'CHANGE_DEPTH':
      return applyChangeDepth(state, action.way);
    case 'REPAIR':
      return applyRepair(state, action);
    case 'FIRE_DECK_GUN':
      return applyFireDeckGun(state, dice, action.targetId);
    case 'LOAD_TORPS':
      return applyLoadTorps(state, action.tubes);
    case 'FIRE_TORPS':
      return applyFireTorps(state, dice, action);
    case 'CHOOSE_ESCORT':
      return activateQueuedEscort(state, dice, action.shipId);
    case 'END_PHASE':
      return applyEndPhase(state);
  }
}
