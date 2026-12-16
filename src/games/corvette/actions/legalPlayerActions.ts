import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { legalDepthCharge } from './legalDepthCharge';
import { legalDetection } from './legalDetection';
import { legalFireAa } from './legalFireAa';
import { legalFireGun } from './legalFireGun';
import { legalMove } from './legalMove';
import { legalRepair } from './legalRepair';
import { legalSmoke } from './legalSmoke';
import { legalTurn } from './legalTurn';

/**
 * Acciones de la fase 3 que cuestan AP, más terminar la fase (siempre permitido). El humo es la
 * última acción (p. 14): tras ponerlo solo queda terminar.
 */
export function legalPlayerActions(state: GameState): readonly Action[] {
  if (state.ap === null) return [];
  if (state.smokeUsed) return [{ type: 'END_PHASE' }];
  return [
    ...legalMove(state),
    ...legalTurn(state),
    ...legalDepthCharge(state),
    ...legalFireGun(state),
    ...legalDetection(state),
    ...legalRepair(state),
    ...legalFireAa(state),
    ...legalSmoke(state),
    { type: 'END_PHASE' },
  ];
}
