import type { ContentFiles } from '../auth/content.types';
import type { GameBackend } from '../storage/GameBackend.types';
import type { AppContext } from './screens/AppContext.types';
import { showGames } from './screens/showGames';
import { showLogin } from './screens/showLogin';
import { showNewGame } from './screens/showNewGame';
import { showPlay } from './screens/showPlay';

/** Enlaza las pantallas entre sí. Contenido y usuario viven solo en memoria. */
export function startApp(root: HTMLElement, backend: GameBackend): void {
  const login = (): void => showLogin(root, enter);

  function enter(user: string, files: ContentFiles): void {
    const ctx: AppContext = {
      root,
      user,
      files,
      backend,
      go: {
        games: () => void showGames(ctx),
        newGame: () => showNewGame(ctx),
        play: (saved) => showPlay(ctx, saved),
        logout: login,
      },
    };
    ctx.go.games();
  }

  login();
}
