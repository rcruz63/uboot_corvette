import type { GameState, TubeState } from '../state.types';
import { RULES } from '../ruleRefs';
import { logEvent } from '../core/logEvent';
import { spendAp } from './spendAp';

/** LOAD TORPS (p. 11-12): carga los tubos elegidos (2, o 1 si el Oficial de Armas murió). */
export function applyLoadTorps(state: GameState, numbers: readonly number[]): GameState {
  const paid = spendAp(state, 'LOAD_TORPS');
  const tubes: TubeState[] = paid.sub.tubes.map((tube, i) =>
    numbers.includes(i + 1) ? 'loaded' : tube,
  );
  return logEvent(
    { ...paid, sub: { ...paid.sub, tubes } },
    RULES.loadTorps,
    `Loaded tubes ${numbers.join(', ')}`,
  );
}
