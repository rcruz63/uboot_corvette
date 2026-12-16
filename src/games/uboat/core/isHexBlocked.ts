import type { Hex } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { isLandHex } from './isLandHex';
import { isOnBoard } from './isOnBoard';
import { shipAt } from './shipAt';

/**
 * "Bloqueado" para los barcos (p. 16-17): tierra, fuera del mapa u otro barco.
 * El U-Boat y los aviones no bloquean (vídeo 1:00:22).
 */
export function isHexBlocked(state: GameState, hex: Hex): boolean {
  if (!isOnBoard(state, hex)) return true;
  return isLandHex(state, hex) || shipAt(state, hex) !== undefined;
}
