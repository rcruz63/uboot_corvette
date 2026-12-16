import { saveGame } from '../../storage/saveGame';
import { h } from '../dom/h';
import type { GameId } from '../game/GameSession.types';
import { createSession } from '../game/createSession';
import { listMissions } from '../game/listMissions';
import { t } from '../i18n/t';
import { tDyn } from '../i18n/tDyn';
import { createDiceSetup } from '../play/createDiceSetup';
import { newGameId } from '../play/newGameId';
import { randomSeed } from '../play/randomSeed';
import { startPlay } from '../play/startPlay';
import { toSavedGame } from '../play/toSavedGame';
import { createMissionPanel } from '../panels/createMissionPanel';
import type { AppContext } from './AppContext.types';
import { pageShell } from './pageShell';

// Juegos con pantalla de partida disponible.
const GAMES: readonly GameId[] = ['uboat', 'corvette'];

async function start(
  ctx: AppContext,
  game: GameId,
  missionId: number,
  name: string,
  seedText: string,
): Promise<void> {
  const seed = /^\d+$/.test(seedText) ? Number(seedText) >>> 0 : randomSeed();
  const dice = createDiceSetup(seed);
  const state = startPlay(createSession(game, ctx.files, missionId, seed), dice);
  const meta = {
    id: newGameId(),
    user: ctx.user,
    game,
    missionId,
    name,
    createdAt: Date.now(),
  };
  const saved = toSavedGame(meta, state, Date.now());
  await saveGame(ctx.backend, saved);
  ctx.go.play(saved);
}

/** Nueva partida: elige juego y misión y lee su descripción (lore) antes de empezar. */
export function showNewGame(ctx: AppContext): void {
  const gameSelect = h(
    'select',
    { id: 'game' },
    ...GAMES.map((g) => h('option', { value: g }, tDyn(`game.${g}`))),
  );
  const missionSelect = h('select', { id: 'mission' });
  const seed = h('input', { id: 'seed', inputmode: 'numeric', pattern: '[0-9]*' });
  const briefing = h('div', { class: 'briefing', 'aria-live': 'polite' });
  const go = h('button', { type: 'submit' }, t('new.start'));
  const form = h(
    'form',
    { class: 'new-game' },
    h('label', { for: 'game' }, t('new.game')),
    gameSelect,
    h('label', { for: 'mission' }, t('new.mission')),
    missionSelect,
    h('h2', {}, t('new.briefing')),
    briefing,
    h('label', { for: 'seed' }, t('new.seed')),
    seed,
    go,
  );

  const missions = () => listMissions(ctx.files, gameSelect.value as GameId);
  const fillMissions = (): void => {
    missionSelect.replaceChildren(
      ...missions().map((m) =>
        h('option', { value: m.id }, t('game.mission', { id: m.id, title: m.title })),
      ),
    );
    showBriefing();
  };
  const showBriefing = (): void => {
    const mission = missions().find((m) => m.id === Number(missionSelect.value));
    briefing.replaceChildren(createMissionPanel(mission));
  };
  gameSelect.addEventListener('change', fillMissions);
  missionSelect.addEventListener('change', showBriefing);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const mission = missions().find((m) => m.id === Number(missionSelect.value));
    if (mission)
      void start(
        ctx,
        gameSelect.value as GameId,
        mission.id,
        mission.title,
        seed.value.trim(),
      );
  });
  pageShell(ctx, t('new.title'), form);
  fillMissions();
}
