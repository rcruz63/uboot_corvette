import { ALL_DIRECTIONS } from '../../../engine/hex';
import type { Action } from '../action.types';
import type { Depth } from '../data/data.types';
import type { GameState } from '../state.types';
import { DEPTH_ORDER } from '../core/depthRank';
import { isShallowHex } from '../core/isShallowHex';

function setupsAt(depth: Depth): Action[] {
  return ALL_DIRECTIONS.map((facing): Action => ({ type: 'SETUP', facing, depth }));
}

function allowedDepths(state: GameState): readonly Depth[] {
  const fixed = state.data.mission.uboat.depth;
  if (fixed) return [fixed];
  if (!isShallowHex(state, state.sub.hex)) return DEPTH_ORDER;
  return DEPTH_ORDER.filter((d) => d === 'surface' || d === 'periscope');
}

/** Preparación (p. 8): orientación a elegir; profundidad a elegir salvo nota de misión (p. 28, 38, 40). */
export function legalSetup(state: GameState): readonly Action[] {
  const depths = allowedDepths(state);
  return depths.flatMap(setupsAt);
}
