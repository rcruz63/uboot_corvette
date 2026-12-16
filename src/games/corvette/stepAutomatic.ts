import type { Dice } from '../../engine';
import type { GameState } from './state.types';
import { legalActions } from './legalActions';
import { applyEndPhase } from './actions/applyEndPhase';
import { eventPhase } from './phases/eventPhase';
import { advancePhase } from './phases/advancePhase';
import { merchantPhase } from './phases/merchantPhase';
import { startCorvetteTurn } from './phases/startCorvetteTurn';
import { startNextTurn } from './phases/startNextTurn';
import { stepDetection } from './phases/stepDetection';
import { heinkelPhase } from './heinkel/heinkelPhase';
import { uboatPhase } from './uboats/uboatPhase';

function corvettePhaseStep(state: GameState, dice: Dice): GameState {
  if (state.ap === null) return startCorvetteTurn(state, dice);
  const onlyEnd = legalActions(state).every((a) => a.type === 'END_PHASE');
  return onlyEnd ? applyEndPhase(state) : state;
}

/**
 * Un paso automático. Devuelve el MISMO objeto de estado cuando toca decidir al jugador (o la
 * partida terminó), y así `resolveAutomatic` sabe que debe parar.
 */
export function stepAutomatic(state: GameState, dice: Dice): GameState {
  if (state.status !== 'playing' || state.pending) return state;
  switch (state.phase) {
    case 'detection':
      return stepDetection(state, dice);
    case 'merchants':
      return advancePhase(merchantPhase(state, dice), 'corvette');
    case 'corvette':
      return corvettePhaseStep(state, dice);
    case 'uboats':
      return advancePhase(uboatPhase(state, dice), 'heinkel');
    case 'heinkel':
      return advancePhase(heinkelPhase(state, dice), 'events');
    case 'events':
      return startNextTurn(eventPhase(state, dice));
    default:
      return state;
  }
}
