import { logEvent, rollDice, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { detectionBurst } from './detectionBurst';
import { detectionDice } from './detectionDice';

function levelFor(state: GameState, value: number): 0 | 1 | 2 {
  const { toDL3, toDL2 } = state.data.tables.detection;
  if (value === toDL3) return 2;
  return value === toDL2 ? 1 : 0;
}

function startDetection(state: GameState, dice: Dice): GameState {
  const nothingToFind = state.dl0 === 0 && state.uboats.every((u) => u.dl === 3);
  if (nothingToFind) {
    const skipped = logEvent(
      state,
      RULES.detection,
      'Detection skipped: no U-Boat to find',
    );
    return { ...skipped, phase: 'merchants' };
  }
  const count = state.corvette.crew.sonar ? 4 : 3;
  const roll = rollDice(state, dice, count, 6, 'Detection');
  const queue = detectionDice(roll.state.data.tables, roll.values);
  const text = `Detection dice ${roll.values.join(',')}: useful ${queue.join(',') || 'none'}`;
  return logEvent(
    { ...roll.state, detectionQueue: queue },
    RULES.detection,
    text,
    roll.record,
  );
}

/**
 * Fase 1, Detección (p. 9-10). Primero tira 4d6 (3d6 sin Sonar); después resuelve los dados
 * útiles de uno en uno en orden 4, 5, 6 (cada paso del motor aplica uno).
 */
export function stepDetection(state: GameState, dice: Dice): GameState {
  const queue = state.detectionQueue;
  if (queue === null) return startDetection(state, dice);
  const [head, ...rest] = queue;
  if (head === undefined) return { ...state, detectionQueue: null, phase: 'merchants' };
  const next = { ...state, detectionQueue: rest };
  return detectionBurst(next, dice, levelFor(next, head));
}
