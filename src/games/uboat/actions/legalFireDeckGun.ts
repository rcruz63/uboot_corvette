import { hexDistance } from '../../../engine/hex';
import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { canSee } from '../core/canSee';
import { affordableCost } from './canAfford';

/**
 * FIRE DECK GUN (p. 11): Superficie, cañón sin daño, barco aliado con línea de visión a Rango 1-3
 * (no en el mismo hex). La orientación no importa.
 */
export function legalFireDeckGun(state: GameState): readonly Action[] {
  if (state.sub.deckGunDamaged || affordableCost(state, 'FIRE_DECK_GUN') === undefined)
    return [];
  return state.ships
    .filter((ship) => {
      const range = hexDistance(state.sub.hex, ship.hex);
      return range >= 1 && range <= 3 && canSee(state, state.sub.hex, ship.hex);
    })
    .map((ship): Action => ({ type: 'FIRE_DECK_GUN', targetId: ship.id }));
}
