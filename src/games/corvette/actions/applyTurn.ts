import { logEvent } from '../../../engine';
import { turnDirection } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { spendAp } from './spendAp';

/** TURN (p. 12): una arista (60º) a izquierda o derecha, sin mover. */
export function applyTurn(state: GameState, side: 'left' | 'right'): GameState {
  const facing = turnDirection(state.corvette.facing, side);
  const paid = spendAp(state, state.data.tables.costs.turn);
  const turned = { ...paid, corvette: { ...paid.corvette, facing } };
  return logEvent(turned, RULES.turn, `Corvette turns ${side} (facing ${facing})`);
}
