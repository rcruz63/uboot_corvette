import type { Hex } from '../../../engine/hex';
import type { GameState } from '../state.types';

/** Pone un U-Boat DL1 nuevo sacado del track DL0 (p. 9, 20). */
export function placeUboat(state: GameState, hex: Hex): GameState {
  const uboat = {
    id: `U${state.nextUboatNumber}`,
    hex,
    dl: 1 as const,
    damaged: false,
    surfaced: false,
  };
  return {
    ...state,
    uboats: [...state.uboats, uboat],
    nextUboatNumber: state.nextUboatNumber + 1,
    dl0: state.dl0 - 1,
  };
}
