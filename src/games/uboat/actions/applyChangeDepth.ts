import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { depthFromRank, depthRank } from '../core/depthRank';
import { logEvent } from '../core/logEvent';
import { spendAp } from './spendAp';

/** CHANGE DEPTH (p. 10): un nivel, una vez por turno. Subir cuesta 1 AP y bajar 2. */
export function applyChangeDepth(state: GameState, way: 'up' | 'down'): GameState {
  const rank = depthRank(state.sub.depth) + (way === 'down' ? 1 : -1);
  const paid = spendAp(state, way === 'down' ? 'DEPTH_DOWN' : 'DEPTH_UP');
  const depth = depthFromRank(rank);
  const moved = { ...paid, depthChanged: true, sub: { ...paid.sub, depth } };
  return logEvent(moved, RULES.changeDepth, `U-Boat goes ${way} to ${depth}`);
}
