import type { Dice } from '../../../engine';
import { oppositeDirection } from '../../../engine/hex';
import type { GameState, TubeState } from '../state.types';
import type { Action } from '../action.types';
import { RULES } from '../ruleRefs';
import { logEvent } from '../core/logEvent';
import { setDetection } from '../core/setDetection';
import { shootTorpedo } from './shootTorpedo';
import { spendAp } from './spendAp';

function shootAll(
  state: GameState,
  dice: Dice,
  count: number,
  dir: 1 | 2 | 3 | 4 | 5 | 6,
) {
  let current = state;
  let anyHit = false;
  for (let i = 0; i < count && current.status === 'playing'; i += 1) {
    const shot = shootTorpedo(current, dice, dir);
    current = shot.state;
    anyHit = anyHit || shot.hit;
  }
  return { state: current, anyHit };
}

/**
 * FIRE TORPS (p. 12): los tubos elegidos quedan vacíos (dudas nº 6) y cada torpedo se tira por
 * separado. Detección: 3 torpedos = DL +1 y algún impacto = DL +1 una sola vez (máx. +2).
 * Disparar sin barco en la línea está permitido (dudas nº 7).
 */
export function applyFireTorps(
  state: GameState,
  dice: Dice,
  action: Extract<Action, { type: 'FIRE_TORPS' }>,
): GameState {
  const paid = spendAp(state, 'FIRE_TORPS');
  const tubes: TubeState[] = paid.sub.tubes.map((t, i) =>
    action.tubes.includes(i + 1) ? 'empty' : t,
  );
  const loaded = { ...paid, sub: { ...paid.sub, tubes } };
  const direction =
    action.end === 'bow' ? state.sub.facing : oppositeDirection(state.sub.facing);
  const logged = logEvent(
    loaded,
    RULES.fireTorps,
    `Fires ${action.tubes.length} torpedo(es) from tubes ${action.tubes.join(', ')}`,
  );
  const result = shootAll(logged, dice, action.tubes.length, direction);
  const noisy = action.tubes.length === 3 ? 1 : 0;
  const bump = noisy + (result.anyHit ? 1 : 0);
  if (bump === 0 || result.state.status !== 'playing') return result.state;
  return setDetection(
    result.state,
    result.state.detection + bump,
    RULES.torpedoDetection,
    'Torpedo noise/hits',
  );
}
