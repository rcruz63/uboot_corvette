import { exportSchema, type SavedGame } from './savedGame.schema';

/**
 * Lee un archivo exportado. Se le da un id nuevo y el usuario actual: así importar nunca pisa
 * una partida existente ni la mete en la cuenta de otra persona. Lanza si el archivo no vale.
 */
export function importGame(text: string, user: string, newId: string): SavedGame {
  const parsed = exportSchema.parse(JSON.parse(text));
  return { ...parsed.game, id: newId, user };
}
