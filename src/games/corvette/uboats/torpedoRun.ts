import { logEvent, rollDice, lookupRange, type Dice } from '../../../engine';
import { oppositeDirection } from '../../../engine/hex';
import type { GameState, UBoat } from '../state.types';
import { RULES } from '../ruleRefs';
import type { LineHit } from '../core/shipsInLines';
import { damageShip } from '../damage/damageShip';

export interface TorpedoRunResult {
  readonly state: GameState;
  readonly hits: number;
  readonly misses: number;
}

/**
 * `count` torpedos contra un barco de la línea (p. 18): 1d6 cada uno contra la tabla de rango
 * y de lado o proa/popa. DUDA-MOTOR-C 8 (= DUDA-MOTOR 7 de U-Boat): "proa/popa" = el torpedo
 * viaja paralelo a la orientación del barco. Cada impacto: 2d6 de daño.
 */
export function torpedoRun(
  state: GameState,
  dice: Dice,
  uboat: UBoat,
  hit: LineHit,
  count: number,
): TorpedoRunResult {
  const roll = rollDice(state, dice, count, 6, `${uboat.id} torpedoes at ${hit.ship.id}`);
  const endOn =
    hit.ship.facing === hit.dir || hit.ship.facing === oppositeDirection(hit.dir);
  const { side, endOn: end } = roll.state.data.tables.torpedoHit;
  const needed = lookupRange(endOn ? end : side, hit.range);
  const hits = roll.values.filter((v) => v >= needed).length;
  const side2 = endOn ? 'bow/stern' : 'side';
  const text = `Range ${hit.range}, ${side2}, needs ${needed}+: ${hits} hit(s) of ${count}`;
  const logged = logEvent(roll.state, RULES.torpedoes, text, roll.record);
  const after = Array.from({ length: hits }).reduce<GameState>(
    (current) => damageShip(current, dice, hit.ship.id, `${uboat.id} torpedo`),
    logged,
  );
  return { state: after, hits, misses: count - hits };
}
