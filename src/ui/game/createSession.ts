import type { ContentFiles } from '../../auth/content.types';
import type { GameId, GameSession } from './GameSession.types';
import { createUboatSession } from './uboat/createUboatSession';
import { loadUboatData } from './loadUboatData';

/** Partida nueva del juego y la misión elegidos. */
export function createSession(
  game: GameId,
  files: ContentFiles,
  missionId: number,
  seed: number,
): GameSession {
  if (game === 'uboat') return createUboatSession(loadUboatData(files, missionId), seed);
  throw new Error(`Juego sin pantalla todavía: ${game}`);
}
