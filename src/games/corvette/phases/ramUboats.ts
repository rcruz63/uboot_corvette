import { logEvent } from '../../../engine';
import type { Dice } from '../../../engine';
import { hexEquals, type Hex } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { damageShip } from '../damage/damageShip';
import { removeUboat } from '../core/removeUboat';

/**
 * Un barco entra en un hex con U-Boats en superficie (p. 11-12): los embiste, quedan destruidos
 * y el barco recibe 1 impacto por cada uno. Con U-Boat sumergido no pasa nada.
 */
export function ramUboats(
  state: GameState,
  dice: Dice,
  at: Hex,
  shipId: string,
): GameState {
  const rammed = state.uboats.filter((u) => u.surfaced && hexEquals(u.hex, at));
  return rammed.reduce((current, u) => {
    if (current.status !== 'playing') return current;
    const logged = logEvent(current, RULES.ram, `${shipId} rams ${u.id}: destroyed`);
    return damageShip(removeUboat(logged, u.id), dice, shipId, 'ramming');
  }, state);
}
