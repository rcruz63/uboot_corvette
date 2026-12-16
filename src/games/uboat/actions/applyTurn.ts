import { turnDirection } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { logEvent } from '../core/logEvent';
import { spendAp } from './spendAp';

/** TURN (p. 10): una arista (60º) a izquierda o derecha. */
export function applyTurn(state: GameState, side: 'left' | 'right'): GameState {
  const facing = turnDirection(state.sub.facing, side);
  const paid = spendAp(state, 'TURN');
  const turned = { ...paid, sub: { ...paid.sub, facing } };
  return logEvent(turned, RULES.turn, `U-Boat turns ${side} (facing ${facing})`);
}
