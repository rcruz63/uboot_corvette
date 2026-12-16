import type { Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { moveMerchant } from './moveMerchant';

/**
 * Fase 2, Mercantes (p. 11): automática. DUDA-MOTOR-C 7: el libro no fija el orden entre
 * mercantes; se usa el de la lista de la misión (solo importa si uno bloquea a otro).
 */
export function merchantPhase(state: GameState, dice: Dice): GameState {
  const ids = state.merchants.map((m) => m.id);
  return ids.reduce((current, id) => moveMerchant(current, dice, id), state);
}
