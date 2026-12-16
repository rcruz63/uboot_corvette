import { logEvent, rollDice, type Dice } from '../../../engine';
import type { GameState, UBoat } from '../state.types';
import { RULES } from '../ruleRefs';
import { nearestShip } from '../core/nearestShip';
import { promoteUboat } from '../core/promoteUboat';
import { shipsInLines } from '../core/shipsInLines';
import { torpedoRun } from './torpedoRun';

const MAX_RANGE = 9;

/**
 * Torpedos de un U-Boat (p. 18-19): barco más cercano en línea (Rango 1-9, empate al azar);
 * d3 torpedos (1-2 = 1, 3-4 = 2, 5-6 = 3). Los fallados siguen a los otros barcos de la línea.
 * Un DL1 o DL2 sube un nivel si algún torpedo impacta, una vez por salva (p. 19-20).
 */
export function fireTorpedoes(state: GameState, dice: Dice, uboat: UBoat): GameState {
  const found = nearestShip(
    state,
    dice,
    uboat.hex,
    MAX_RANGE,
    `${uboat.id} torpedo target`,
  );
  if (!found.hit)
    return logEvent(found.state, RULES.torpedoes, `${uboat.id}: no target in line`);
  const roll = rollDice(found.state, dice, 1, 6, `${uboat.id} torpedo count (d3)`);
  const count = Math.ceil((roll.values[0] as number) / 2);
  const logged = logEvent(
    roll.state,
    RULES.torpedoes,
    `${uboat.id} fires ${count} torpedo(es)`,
    roll.record,
  );
  const line = shipsInLines(logged, uboat.hex, MAX_RANGE).filter(
    (h) => h.dir === found.hit?.dir,
  );
  const done = runLine(logged, dice, uboat, line, count);
  return done.hit && done.state.status === 'playing'
    ? promoteUboat(done.state, uboat.id, 'torpedo hit')
    : done.state;
}

interface SalvoResult {
  readonly state: GameState;
  readonly hit: boolean;
}

function runLine(
  state: GameState,
  dice: Dice,
  uboat: UBoat,
  line: ReturnType<typeof shipsInLines>,
  count: number,
): SalvoResult {
  let current = state;
  let left = count;
  let hit = false;
  for (const target of line) {
    if (left === 0 || current.status !== 'playing') break;
    const run = torpedoRun(current, dice, uboat, target, left);
    current = run.state;
    left = run.misses;
    hit = hit || run.hits > 0;
  }
  return { state: current, hit };
}
