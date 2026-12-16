import { formatHexId, hexNeighbor } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { endGame } from '../core/endGame';
import { isOnBoard } from '../core/isOnBoard';
import { logEvent } from '../core/logEvent';
import { spendAp } from './spendAp';

/**
 * MOVE (p. 10): un hex hacia donde mira. Salir del mapa es un MOVE normal sin coste aparte
 * (dudas nº 3); `legalMove` solo lo permite desde el hex de la flecha roja con el objetivo cumplido.
 */
export function applyMove(state: GameState): GameState {
  const target = hexNeighbor(state.sub.hex, state.sub.facing);
  const paid = spendAp(state, 'MOVE');
  if (!isOnBoard(state, target)) {
    return endGame(paid, 'won', 'U-Boat left the map by the exit arrow');
  }
  const moved = { ...paid, sub: { ...paid.sub, hex: target } };
  return logEvent(moved, RULES.move, `U-Boat moves to ${formatHexId(target)}`);
}
