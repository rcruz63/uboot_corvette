import type { SavedGame } from '../../storage/savedGame.schema';
import type { PlayState } from './PlayState.types';

/** Datos que no cambian durante la partida. */
export type SaveMeta = Pick<
  SavedGame,
  'id' | 'user' | 'game' | 'missionId' | 'name' | 'createdAt'
>;

/** Registro para IndexedDB: estado del motor (sin datos de los libros), semilla y dados. */
export function toSavedGame(meta: SaveMeta, state: PlayState, now: number): SavedGame {
  return {
    ...meta,
    updatedAt: now,
    turn: state.session.view().turn,
    state: state.session.serialize(),
    seeded: state.dice.seeded,
    diceMode: state.dice.mode,
    manualQueue: [...state.dice.queue.values],
  };
}
