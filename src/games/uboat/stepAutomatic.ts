import type { Dice } from '../../engine';
import type { GameState } from './state.types';
import { applyEndPhase } from './actions/applyEndPhase';
import { startUboatTurn } from './actions/startUboatTurn';
import { stepEscortPhase } from './enemy/stepEscortPhase';
import { advancePhase } from './phases/advancePhase';
import { bomberPhase } from './phases/bomberPhase';
import { detectionPhase } from './phases/detectionPhase';
import { eventPhase } from './phases/eventPhase';
import { merchantPhase } from './phases/merchantPhase';
import { startNextTurn } from './phases/startNextTurn';
import { legalActions } from './legalActions';

function uboatPhaseStep(state: GameState, dice: Dice): GameState {
  if (state.ap === null) return startUboatTurn(state, dice);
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
    case 'uboat':
      return uboatPhaseStep(state, dice);
    case 'merchants':
      return advancePhase(merchantPhase(state, dice), 'detection');
    case 'detection':
      return advancePhase(detectionPhase(state, dice), 'escorts');
    case 'escorts':
      return stepEscortPhase(state, dice);
    case 'bombers':
      return advancePhase(bomberPhase(state, dice), 'events');
    case 'events':
      return startNextTurn(eventPhase(state, dice));
    default:
      return state;
  }
}
