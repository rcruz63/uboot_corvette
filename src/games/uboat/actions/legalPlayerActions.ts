import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { legalChangeDepth } from './legalChangeDepth';
import { legalFireDeckGun } from './legalFireDeckGun';
import { legalFireTorps } from './legalFireTorps';
import { legalLoadTorps } from './legalLoadTorps';
import { legalMove } from './legalMove';
import { legalRepair } from './legalRepair';
import { legalTurn } from './legalTurn';

/** Acciones de la fase 1 que cuestan AP, más terminar la fase (siempre permitido). */
export function legalPlayerActions(state: GameState): readonly Action[] {
  if (state.ap === null) return [];
  return [
    ...legalMove(state),
    ...legalTurn(state),
    ...legalChangeDepth(state),
    ...legalRepair(state),
    ...legalFireDeckGun(state),
    ...legalLoadTorps(state),
    ...legalFireTorps(state),
    { type: 'END_PHASE' },
  ];
}
