import type { ContentFiles } from '../../auth/content.types';
import type { GameBackend } from '../../storage/GameBackend.types';
import type { SavedGame } from '../../storage/savedGame.schema';

/** Lo que comparten las pantallas una vez dentro: usuario, contenido descifrado y base de datos. */
export interface AppContext {
  readonly root: HTMLElement;
  readonly user: string;
  readonly files: ContentFiles;
  readonly backend: GameBackend;
  readonly go: {
    games(): void;
    newGame(): void;
    play(saved: SavedGame): void;
    logout(): void;
  };
}
