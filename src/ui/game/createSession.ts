import type { ContentFiles } from '../../auth/content.types';
import { createCorvetteSession } from './corvette/createCorvetteSession';
import { loadCorvetteData } from './corvette/loadCorvetteData';
import type { GameId, GameSession } from './GameSession.types';
import { loadUboatData } from './loadUboatData';
import { createUboatSession } from './uboat/createUboatSession';

/** Partida nueva del juego y la misión elegidos. */
export function createSession(
  game: GameId,
  files: ContentFiles,
  missionId: number,
  seed: number,
): GameSession {
  if (game === 'uboat') return createUboatSession(loadUboatData(files, missionId), seed);
  return createCorvetteSession(loadCorvetteData(files, missionId), seed);
}
