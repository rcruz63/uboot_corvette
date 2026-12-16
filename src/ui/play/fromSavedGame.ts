import type { ContentFiles } from '../../auth/content.types';
import type { SavedGame } from '../../storage/savedGame.schema';
import { restoreSession } from '../game/restoreSession';
import { startPlay } from './startPlay';
import type { PlayState } from './PlayState.types';

/** Reabre una partida guardada con sus dados exactamente donde estaban. */
export function fromSavedGame(saved: SavedGame, files: ContentFiles): PlayState {
  const session = restoreSession(saved.game, files, saved.missionId, saved.state);
  return startPlay(session, {
    mode: saved.diceMode,
    seeded: saved.seeded,
    queue: { values: saved.manualQueue },
  });
}
