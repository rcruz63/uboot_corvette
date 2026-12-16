import { deleteGame } from '../../storage/deleteGame';
import { exportGame } from '../../storage/exportGame';
import { importGame } from '../../storage/importGame';
import { listGames } from '../../storage/listGames';
import { saveGame } from '../../storage/saveGame';
import type { SavedGame } from '../../storage/savedGame.schema';
import { h } from '../dom/h';
import { t } from '../i18n/t';
import { downloadText } from '../play/downloadText';
import { newGameId } from '../play/newGameId';
import type { AppContext } from './AppContext.types';
import { pageShell } from './pageShell';

function card(ctx: AppContext, game: SavedGame, refresh: () => void): HTMLElement {
  const title = `${t(`game.${game.game}`)} · ${t('game.mission', { id: game.missionId, title: game.name })}`;
  const remove = async (): Promise<void> => {
    if (!confirm(t('games.confirmDelete', { name: game.name }))) return;
    await deleteGame(ctx.backend, game.id);
    refresh();
  };
  return h(
    'li',
    { class: 'game-card' },
    h('h2', {}, title),
    h(
      'p',
      { class: 'muted' },
      `${t('games.turn', { turn: game.turn })} · ${t('games.updated', { date: new Date(game.updatedAt).toLocaleString('es-ES') })}`,
    ),
    h('button', { onclick: () => ctx.go.play(game) }, t('games.continue')),
    h(
      'button',
      {
        onclick: () =>
          downloadText(
            `${game.game}-m${game.missionId}-${game.id.slice(0, 8)}.json`,
            exportGame(game),
          ),
      },
      t('games.export'),
    ),
    h('button', { class: 'danger', onclick: remove }, t('games.delete')),
  );
}

async function importFile(
  ctx: AppContext,
  file: File,
  notice: HTMLElement,
): Promise<void> {
  try {
    await saveGame(ctx.backend, importGame(await file.text(), ctx.user, newGameId()));
    ctx.go.games();
  } catch (error) {
    notice.textContent = t('games.importError', {
      reason: error instanceof Error ? error.message.slice(0, 120) : '?',
    });
  }
}

/** Lista de partidas del usuario: continuar, borrar, exportar, importar y crear una nueva. */
export async function showGames(ctx: AppContext): Promise<void> {
  const { games, corrupt } = await listGames(ctx.backend, ctx.user);
  const notice = h(
    'p',
    { class: 'warn', role: 'alert' },
    corrupt > 0 ? `${corrupt} partida(s) dañada(s) no se pueden mostrar.` : '',
  );
  const file = h('input', {
    type: 'file',
    accept: 'application/json,.json',
    class: 'sr-only',
    id: 'import-file',
  });
  file.addEventListener(
    'change',
    () => file.files?.[0] && void importFile(ctx, file.files[0], notice),
  );
  const list =
    games.length > 0
      ? h('ul', { class: 'games' }, ...games.map((g) => card(ctx, g, ctx.go.games)))
      : h('p', {}, t('games.empty'));
  pageShell(
    ctx,
    t('games.title'),
    h(
      'div',
      { class: 'toolbar' },
      h('button', { onclick: ctx.go.newGame }, t('games.new')),
      h('label', { for: 'import-file', class: 'button' }, t('games.import')),
      file,
    ),
    notice,
    list,
  );
}
