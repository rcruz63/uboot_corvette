import { logEvent } from '../../../engine';
import { parseHexId } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { spendAp } from './spendAp';

/** DEPLOY SMOKE (p. 14-15): humo en un hex adyacente; dura hasta la fase 6. Es la última acción. */
export function applyDeploySmoke(state: GameState, hex: string): GameState {
  const paid = spendAp(state, state.data.tables.costs.smoke);
  const smoked = { ...paid, smoke: parseHexId(hex), smokeUsed: true };
  return logEvent(smoked, RULES.smoke, `Smoke deployed at ${hex}`);
}
