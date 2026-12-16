import type { GameState, Merchant } from '../state.types';

export function updateMerchant(state: GameState, merchant: Merchant): GameState {
  const merchants = state.merchants.map((m) => (m.id === merchant.id ? merchant : m));
  return { ...state, merchants };
}
