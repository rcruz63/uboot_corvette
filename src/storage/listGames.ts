import type { GameBackend } from './GameBackend.types';
import { savedGameSchema, type SavedGame } from './savedGame.schema';

export interface GameList {
  readonly games: readonly SavedGame[];
  /** Registros de este usuario que no pasan el esquema (se avisan, no se ocultan). */
  readonly corrupt: number;
}

/** Partidas del usuario, de la más reciente a la más antigua, validadas con zod. */
export async function listGames(backend: GameBackend, user: string): Promise<GameList> {
  const rows = (await backend.all()).filter(
    (row) => (row as { user?: string }).user === user,
  );
  const parsed = rows.map((row) => savedGameSchema.safeParse(row));
  const games = parsed.flatMap((r) => (r.success ? [r.data] : []));
  return {
    games: games.sort((a, b) => b.updatedAt - a.updatedAt),
    corrupt: rows.length - games.length,
  };
}
