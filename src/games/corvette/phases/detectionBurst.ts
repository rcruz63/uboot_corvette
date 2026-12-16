import { logEvent } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { promoteUboat } from '../core/promoteUboat';
import { spawnFromTrack } from '../core/spawnFromTrack';
import { uboatsInReach } from '../core/uboatsInReach';
import type { Dice } from '../../../engine';

/**
 * Efecto de un dado de detección (p. 9-10; tablas-corvette §1). `dl` es el nivel del U-Boat
 * que puede subir: 2 (dado 4), 1 (dado 5) o 0 (dado 6, saca uno del track). Con varios
 * candidatos elige el jugador (pending); sin candidato el dado se pierde.
 */
export function detectionBurst(state: GameState, dice: Dice, dl: 0 | 1 | 2): GameState {
  if (dl === 0) return spawnFromTrack(state, dice);
  const found = uboatsInReach(state, dl);
  if (found.length === 0)
    return logEvent(state, RULES.detection, `No DL${dl} U-Boat in reach: die lost`);
  const first = found[0];
  if (found.length === 1 && first) return promoteUboat(state, first.id, 'detection');
  return { ...state, pending: { kind: 'detect', candidates: found.map((u) => u.id) } };
}
