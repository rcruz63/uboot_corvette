import { logEvent, rollDice, type Dice } from '../../../engine';
import { formatHexId, type Direction, type Hex } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { firstValidHex } from './firstValidHex';
import { placeUboat } from './placeUboat';

// DUDA-MOTOR-C 4: dudas.es.md nº 25 fija un tope de 6 repeticiones de dirección.
const MAX_ATTEMPTS = 6;

/**
 * Saca un U-Boat del track DL0 y lo pone a `distance` hexes de `origin` en la dirección del
 * d6 (compass, dudas nº 2). Si no hay hex, repite la dirección (p. 9, 20; dudas nº 25).
 */
export function spawnUboat(
  state: GameState,
  dice: Dice,
  origin: Hex,
  distance: number,
  why: string,
): GameState {
  let current = state;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    const roll = rollDice(current, dice, 1, 6, `Compass direction (${why})`);
    const dir = roll.values[0] as Direction;
    const hex = firstValidHex(roll.state, origin, dir, distance);
    const text = hex
      ? `new DL1 U-Boat at ${formatHexId(hex)}`
      : 'no free hex, new direction';
    current = logEvent(
      roll.state,
      RULES.compass,
      `Direction ${dir}: ${text}`,
      roll.record,
    );
    if (hex) return placeUboat(current, hex);
  }
  return logEvent(
    current,
    RULES.compass,
    'No hex found after 6 tries: U-Boat not placed',
  );
}
