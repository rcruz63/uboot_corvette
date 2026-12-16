import type { ContentFiles } from '../../auth/content.types';
import { loadCorvetteData } from './corvette/loadCorvetteData';
import { restoreCorvetteSession } from './corvette/restoreCorvetteSession';
import type { GameId, GameSession } from './GameSession.types';
import { loadUboatData } from './loadUboatData';
import { restoreUboatSession } from './uboat/restoreUboatSession';

/** Reanuda una partida guardada (el estado se valida con zod dentro del motor). */
export function restoreSession(
  game: GameId,
  files: ContentFiles,
  missionId: number,
  stateJson: string,
): GameSession {
  if (game === 'uboat')
    return restoreUboatSession(stateJson, loadUboatData(files, missionId));
  return restoreCorvetteSession(stateJson, loadCorvetteData(files, missionId));
}
