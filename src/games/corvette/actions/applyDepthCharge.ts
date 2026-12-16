import { logEvent, rollDice, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { removeUboat } from '../core/removeUboat';
import { updateUboat } from '../core/updateUboat';
import { chargeTargets } from './chargeTargets';
import { spendAp } from './spendAp';

function describe(killed: boolean, hits: number): string {
  if (killed) return 'destroyed';
  return hits === 1 ? 'damaged' : 'no effect';
}

function chargeOne(state: GameState, dice: Dice, uboatId: string): GameState {
  const uboat = state.uboats.find((u) => u.id === uboatId);
  if (!uboat) return state;
  const count = state.corvette.crew.chargeChief ? 3 : 2;
  const roll = rollDice(state, dice, count, 6, `Depth charges vs ${uboatId}`);
  const needed = roll.state.data.tables.needs.depthCharge[`${uboat.dl}`];
  const hits = roll.values.filter((v) => v >= needed).length;
  const killed = hits >= 2 || (hits === 1 && uboat.damaged);
  const verdict = describe(killed, hits);
  const text = `${uboatId} (DL${uboat.dl}) needs ${needed}+: ${hits} hit(s), ${verdict}`;
  const logged = logEvent(roll.state, RULES.depthCharge, text, roll.record);
  if (killed) return removeUboat(logged, uboatId);
  return hits === 1 ? updateUboat(logged, { ...uboat, damaged: true }) : logged;
}

/**
 * DEPTH CHARGE (p. 13): 3d6 (2d6 sin Jefe de Cargas) por cada U-Boat sumergido a Rango 0-1. El
 * primer impacto lo daña; el segundo, aunque sea de otra acción, lo destruye; los sobrantes se pierden.
 */
export function applyDepthCharge(state: GameState, dice: Dice): GameState {
  const paid = spendAp(state, state.data.tables.costs.depthCharge);
  const ids = chargeTargets(paid).map((u) => u.id);
  return ids.reduce((current, id) => chargeOne(current, dice, id), paid);
}
