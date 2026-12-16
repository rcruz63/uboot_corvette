import type { ContentFiles } from '../../auth/content.types';
import type { GameId, GameSession } from './GameSession.types';
import { restoreUboatSession } from './uboat/restoreUboatSession';
import { loadUboatData } from './loadUboatData';

/** Reanuda una partida guardada (el estado se valida con zod dentro del motor). */
export function restoreSession(
  game: GameId,
  files: ContentFiles,
  missionId: number,
  stateJson: string,
): GameSession {
  if (game === 'uboat')
    return restoreUboatSession(stateJson, loadUboatData(files, missionId));
  throw new Error(`Juego sin pantalla todavía: ${game}`);
}
