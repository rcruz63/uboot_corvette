import type { GameState, TubeState } from '../state.types';
import type { Action } from '../action.types';
import { RULES } from '../ruleRefs';
import { logEvent } from '../core/logEvent';
import { spendAp } from './spendAp';

function repairedTubes(
  tubes: readonly TubeState[],
  numbers: readonly number[],
): TubeState[] {
  // Un tubo reparado queda vacío: hay que cargarlo (p. 11).
  return tubes.map((tube, i) => (numbers.includes(i + 1) ? 'empty' : tube));
}

/** REPAIR (p. 10-11): quita 1 marcador de daño o arregla hasta 2 tubos. El casco no se repara. */
export function applyRepair(
  state: GameState,
  action: Extract<Action, { type: 'REPAIR' }>,
): GameState {
  const paid = spendAp(state, 'REPAIR');
  const { sub } = paid;
  const fixed = {
    engine: { ...sub, engineDamaged: false },
    flak: { ...sub, flakDamaged: false },
    deckGun: { ...sub, deckGunDamaged: false },
    tubes: { ...sub, tubes: repairedTubes(sub.tubes, action.tubes) },
  }[action.target];
  return logEvent(
    { ...paid, sub: fixed },
    RULES.repair,
    `Repaired ${action.target} ${action.tubes.join(',')}`.trim(),
  );
}
