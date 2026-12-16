import type { Hex } from '../../../engine/hex';
import { hexEquals } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { isLandHex } from './isLandHex';
import { isOnBoard } from './isOnBoard';
import { merchantAt } from './merchantAt';

/**
 * "Bloqueado" para mover (p. 12): tierra, fuera del mapa o hex con un barco. Los U-Boats y
 * los aviones no bloquean (vídeo 37:13).
 */
export function isHexBlocked(state: GameState, hex: Hex): boolean {
  if (!isOnBoard(state, hex) || isLandHex(state, hex)) return true;
  return merchantAt(state, hex) !== undefined || hexEquals(state.corvette.hex, hex);
}
