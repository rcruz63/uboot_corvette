import { hexEquals, hexNeighbor, parseHexId } from '../../../engine/hex';
import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { isHexBlocked } from '../core/isHexBlocked';
import { isObjectiveMet } from '../core/isObjectiveMet';
import { isOnBoard } from '../core/isOnBoard';
import { canAfford } from './canAfford';

const TURNS = ['none', 'left', 'right'] as const;

function canLeaveMap(state: GameState): boolean {
  const { objective, corvette } = state.data.mission;
  const fromStart = hexEquals(state.corvette.hex, parseHexId(corvette));
  if (!fromStart) return false;
  if (objective.kind === 'rescue') return state.rescued;
  return objective.kind === 'destroyAndExit' && isObjectiveMet(state);
}

/**
 * MOVE (p. 12): 1 hex hacia donde mira y después, opcionalmente, un giro de 1 arista. No a un hex
 * bloqueado (tierra, fuera del mapa o barco). Salir del mapa: solo desde el hex C inicial y con la
 * primera parte del objetivo cumplida (p. 32, 42; DUDA-MOTOR-C 12: "desde el hex C").
 */
export function legalMove(state: GameState): readonly Action[] {
  if (!canAfford(state, state.data.tables.costs.move)) return [];
  const target = hexNeighbor(state.corvette.hex, state.corvette.facing);
  if (!isOnBoard(state, target))
    return canLeaveMap(state) ? [{ type: 'MOVE', turn: 'none' }] : [];
  if (isHexBlocked(state, target)) return [];
  return TURNS.map((turn): Action => ({ type: 'MOVE', turn }));
}
