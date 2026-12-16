import { logEvent, rollDice, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { promoteUboat } from '../core/promoteUboat';
import { spawnFromTrack } from '../core/spawnFromTrack';
import { spendAp } from './spendAp';

/**
 * DETECTION (p. 14): se eligió antes el U-Boat; se tira 4d6 (3d6 sin Sonar) y solo cuenta un
 * dado, el del nivel elegido (2 -> el 4, 1 -> el 5, DL0 -> el 6). Los demás no valen.
 */
export function applyDetection(
  state: GameState,
  dice: Dice,
  level: 0 | 1 | 2,
  targetId: string | undefined,
): GameState {
  const paid = spendAp(state, state.data.tables.costs.detection);
  const roll = rollDice(
    paid,
    dice,
    paid.corvette.crew.sonar ? 4 : 3,
    6,
    'Detection action',
  );
  const { toDL3, toDL2, spawn } = roll.state.data.tables.detection;
  const needed = [spawn, toDL2, toDL3][level] as number;
  const ok = roll.values.includes(needed);
  const text = `Dice ${roll.values.join(',')}, needs a ${needed}: ${ok ? 'found' : 'nothing'}`;
  const logged = logEvent(roll.state, RULES.detectionAction, text, roll.record);
  if (!ok) return logged;
  if (level === 0 || targetId === undefined) return spawnFromTrack(logged, dice);
  return promoteUboat(logged, targetId, 'detection action');
}
