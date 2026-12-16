import type { BoardSize, Hex } from './hex.types';

/** ¿Cae el hex dentro del tablero rectangular? Fuera del mapa los barcos no entran. */
export function isInBoard(hex: Hex, board: BoardSize): boolean {
  const row = hex.r + (hex.q - (hex.q & 1)) / 2;
  const colOk = hex.q >= 0 && hex.q < board.cols;
  return colOk && row >= 1 && row <= board.rows;
}
