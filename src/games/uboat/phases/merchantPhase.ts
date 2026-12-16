import type { Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { moveMerchant } from './moveMerchant';

/** Fase 2, Mercantes (p. 14): automática, uno a uno. */
export function merchantPhase(state: GameState, dice: Dice): GameState {
  const ids = state.ships.filter((s) => s.kind === 'merchant').map((s) => s.id);
  return ids.reduce(
    (current, id) =>
      current.status === 'playing' ? moveMerchant(current, dice, id) : current,
    state,
  );
}
