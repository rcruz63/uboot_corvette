import { lookupRange, type Dice } from '../../../engine';
import { oppositeDirection, type Direction } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { logEvent } from '../core/logEvent';
import { rollDice } from '../core/rollDice';
import { damageShip } from '../damage/damageShip';
import { torpedoLine, type LineTarget } from './torpedoLine';

export interface TorpedoShot {
  readonly state: GameState;
  readonly hit: boolean;
}

function tryTarget(
  state: GameState,
  dice: Dice,
  direction: Direction,
  target: LineTarget,
): TorpedoShot {
  const { ship, range } = target;
  // DUDA-MOTOR 7: "proa o popa" = el torpedo viaja paralelo a la orientación del barco (p. 12).
  const endOn = ship.facing === direction || ship.facing === oppositeDirection(direction);
  const rows = state.data.tables.torpedoHit[endOn ? 'endOn' : 'side'];
  const needed = lookupRange(rows, range);
  const roll = rollDice(state, dice, 1, 6, `Torpedo vs ${ship.id}`);
  const hit = (roll.values[0] as number) >= needed;
  const face = endOn ? 'bow/stern' : 'side';
  const text = `Torpedo vs ${ship.id}, range ${range}, ${face}, needs ${needed}+: ${hit ? 'hit' : 'miss'}`;
  const logged = logEvent(roll.state, RULES.fireTorps, text, roll.record);
  return { state: hit ? damageShip(logged, dice, ship.id) : logged, hit };
}

function along(
  state: GameState,
  dice: Dice,
  direction: Direction,
  targets: readonly LineTarget[],
): TorpedoShot {
  const [first, ...others] = targets;
  if (!first) return { state, hit: false };
  const shot = tryTarget(state, dice, direction, first);
  return shot.hit ? shot : along(shot.state, dice, direction, others);
}

/**
 * Un torpedo (p. 12): 1d6 contra el primer barco de la línea; si falla sigue y se tira contra el
 * siguiente, con su propio rango y cara (vídeo 35:24-35:58).
 */
export function shootTorpedo(
  state: GameState,
  dice: Dice,
  direction: Direction,
): TorpedoShot {
  return along(state, dice, direction, torpedoLine(state, direction));
}
