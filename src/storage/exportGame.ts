import type { SavedGame } from './savedGame.schema';

/** Texto del archivo de exportación: formato versionado para poder importarlo luego. */
export function exportGame(game: SavedGame): string {
  return JSON.stringify({ format: 'uboot-corvette-game', version: 1, game }, null, 1);
}
