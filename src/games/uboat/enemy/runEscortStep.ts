import type { Dice } from '../../../engine';
import { hexNeighbor } from '../../../engine/hex';
import type { GameState } from '../state.types';
import type { TablesData } from '../data/data.types';
import { isHexBlocked } from '../core/isHexBlocked';
import { depthCharge } from './depthCharge';
import { escortFire } from './escortFire';
import { moveEscort } from './moveEscort';
import { turnEscort } from './turnEscort';

export type EscortStep = TablesData['escortSteps']['1'][number];

function isBlockedAhead(state: GameState, shipId: string): boolean {
  const ship = state.ships.find((s) => s.id === shipId);
  return ship ? isHexBlocked(state, hexNeighbor(ship.hex, ship.facing)) : false;
}

/**
 * Ejecuta un paso de la tabla de escoltas (p. 15-16). Los pasos con `minDL` solo se hacen con
 * ese DL del mapa (dudas nº 11: un escolta dañado también actúa con el DL real).
 * DUDA-MOTOR 3: "queda bloqueado" se evalúa tras el MOVE, mirando el hex de delante.
 */
export function runEscortStep(
  state: GameState,
  dice: Dice,
  shipId: string,
  step: EscortStep,
): GameState {
  if (step.minDL !== undefined && state.detection < step.minDL) return state;
  switch (step.do) {
    case 'MOVE':
      return moveEscort(state, shipId);
    case 'TURN':
      return turnEscort(state, dice, shipId);
    case 'TURN_IF_BLOCKED':
      return isBlockedAhead(state, shipId) ? turnEscort(state, dice, shipId) : state;
    case 'DEPTH_CHARGE':
      return depthCharge(state, dice, shipId);
    case 'FIRE':
      return escortFire(state, dice, shipId);
    case 'FIRE_OR_DEPTH_CHARGE':
      return state.sub.depth === 'surface'
        ? escortFire(state, dice, shipId)
        : depthCharge(state, dice, shipId);
  }
}
