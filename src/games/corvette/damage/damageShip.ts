import type { Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { CORVETTE_ID } from '../core/shipViews';
import { damageCorvette } from './damageCorvette';
import { damageMerchant } from './damageMerchant';

/** Un impacto en cualquier barco, corbeta o mercante (p. 16). */
export function damageShip(
  state: GameState,
  dice: Dice,
  shipId: string,
  source: string,
): GameState {
  if (shipId === CORVETTE_ID) return damageCorvette(state, dice, source);
  return damageMerchant(state, dice, shipId, source);
}
