import { logEvent, type Dice } from '../../../engine';
import { formatHexId, hexNeighbor, turnDirection } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { endGame } from '../core/endGame';
import { isOnBoard } from '../core/isOnBoard';
import { CORVETTE_ID } from '../core/shipViews';
import { ramUboats } from '../phases/ramUboats';
import { spendAp } from './spendAp';

function turnAfterMove(state: GameState, turn: 'none' | 'left' | 'right'): GameState {
  if (turn === 'none' || state.status !== 'playing') return state;
  const facing = turnDirection(state.corvette.facing, turn);
  return logEvent(
    { ...state, corvette: { ...state.corvette, facing } },
    RULES.turn,
    `Corvette turns ${turn} after moving`,
  );
}

/**
 * MOVE (p. 12): un hex hacia donde mira y, si se quiere, un giro de 1 arista (no se puede girar
 * sin mover). Entrar en un hex con un U-Boat en superficie lo embiste (p. 12). Salir del mapa es
 * un MOVE normal sin coste aparte (dudas nº 3); `legalMove` solo lo permite con el objetivo.
 */
export function applyMove(
  state: GameState,
  dice: Dice,
  turn: 'none' | 'left' | 'right',
): GameState {
  const target = hexNeighbor(state.corvette.hex, state.corvette.facing);
  const paid = spendAp(state, state.data.tables.costs.move);
  if (!isOnBoard(state, target)) return endGame(paid, 'won', 'The Corvette left the map');
  const moved = { ...paid, corvette: { ...paid.corvette, hex: target } };
  const logged = logEvent(moved, RULES.move, `Corvette moves to ${formatHexId(target)}`);
  return turnAfterMove(ramUboats(logged, dice, target, CORVETTE_ID), turn);
}
