import type { ContentFiles } from '../../auth/content.types';
import { ContentError } from '../../auth/ContentError';
import type { GameId } from './GameSession.types';
import { loreSchema, type MissionInfo } from './lore.types';
import { readJsonFile } from './readJsonFile';

/**
 * Misiones de un juego con su descripción (lore en español). El lore es obligatorio: si falta
 * una misión en el archivo, es un contenido incompleto y se avisa en vez de inventar texto.
 */
export function listMissions(files: ContentFiles, game: GameId): readonly MissionInfo[] {
  const parsed = loreSchema.safeParse(readJsonFile(files, `data/lore/${game}.es.json`));
  if (!parsed.success) throw new ContentError('invalid_content', `lore ${game}`);
  return parsed.data.missions;
}
