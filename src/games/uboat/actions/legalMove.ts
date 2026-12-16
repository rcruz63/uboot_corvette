import { hexEquals, hexNeighbor, parseHexId } from '../../../engine/hex';
import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { depthRank } from '../core/depthRank';
import { isLandHex } from '../core/isLandHex';
import { isObjectiveMet } from '../core/isObjectiveMet';
import { isOnBoard } from '../core/isOnBoard';
import { isShallowHex } from '../core/isShallowHex';
import { shipAt } from '../core/shipAt';
import { affordableCost } from './canAfford';

const MOVE: Action = { type: 'MOVE' };

function canLeaveMap(state: GameState): boolean {
  const exit = state.data.mission.uboatExit;
  if (exit === null || !hexEquals(state.sub.hex, parseHexId(exit))) return false;
  return isObjectiveMet(state);
}

/**
 * MOVE (p. 10): no a tierra; poco profundo solo en Superficie/Periscopio; un hex con barco solo
 * a Medio/Profundo. Salir del mapa: solo desde la salida roja con el objetivo cumplido
 * (DUDA-MOTOR 6: el libro no dice si se puede salir antes; se exige el objetivo, p. 24).
 */
export function legalMove(state: GameState): readonly Action[] {
  if (affordableCost(state, 'MOVE') === undefined) return [];
  const target = hexNeighbor(state.sub.hex, state.sub.facing);
  if (!isOnBoard(state, target)) return canLeaveMap(state) ? [MOVE] : [];
  if (isLandHex(state, target)) return [];
  const rank = depthRank(state.sub.depth);
  if (isShallowHex(state, target) && rank > 1) return [];
  if (shipAt(state, target) && rank < 2) return [];
  return [MOVE];
}
