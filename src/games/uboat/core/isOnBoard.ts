import { isInBoard, type Hex } from '../../../engine/hex';
import type { GameState } from '../state.types';

export function isOnBoard(state: GameState, hex: Hex): boolean {
  return isInBoard(hex, state.data.mission.board);
}
