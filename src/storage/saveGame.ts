import type { GameBackend } from './GameBackend.types';
import { savedGameSchema, type SavedGame } from './savedGame.schema';

/** Guarda (o sustituye) una partida. Valida antes de escribir: nunca se guarda algo corrupto. */
export async function saveGame(backend: GameBackend, game: SavedGame): Promise<void> {
  await backend.put(savedGameSchema.parse(game));
}
