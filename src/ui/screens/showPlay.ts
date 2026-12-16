import { saveGame } from '../../storage/saveGame';
import type { SavedGame } from '../../storage/savedGame.schema';
import { h } from '../dom/h';
import { listMissions } from '../game/listMissions';
import { t } from '../i18n/t';
import { createActionBar } from '../panels/createActionBar';
import { createDiceControl } from '../panels/createDiceControl';
import { createMissionPanel } from '../panels/createMissionPanel';
import { createRollLog } from '../panels/createRollLog';
import { createRulesPanel } from '../panels/createRulesPanel';
import { createStatusPanel } from '../panels/createStatusPanel';
import { createMapView } from '../map/createMapView';
import { fromSavedGame } from '../play/fromSavedGame';
import { performAction } from '../play/performAction';
import type { PlayState } from '../play/PlayState.types';
import { setDiceMode } from '../play/setDiceMode';
import { submitDie } from '../play/submitDie';
import { toSavedGame } from '../play/toSavedGame';
import { buildRulesIndex } from '../rules/buildRulesIndex';
import type { AppContext } from './AppContext.types';

/** Pantalla de partida: mapa, acciones legales, estado, dados, registro y panel de reglas. */
export function showPlay(ctx: AppContext, saved: SavedGame): void {
  let state: PlayState = fromSavedGame(saved, ctx.files);
  const meta = {
    id: saved.id,
    user: saved.user,
    game: saved.game,
    missionId: saved.missionId,
    name: saved.name,
    createdAt: saved.createdAt,
  };
  const rules = createRulesPanel(buildRulesIndex(ctx.files, saved.game));
  const log = createRollLog(rules.openRule);
  const status = createStatusPanel();
  const actions = createActionBar((key) => apply(performAction(state, key)));
  const dice = createDiceControl(
    (mode) => apply(setDiceMode(state, mode)),
    (value) => apply(submitDie(state, value)),
  );
  const map = createMapView(state.session.view().map);
  const banner = h('p', { class: 'banner', role: 'status' });
  const mission = listMissions(ctx.files, saved.game).find(
    (m) => m.id === saved.missionId,
  );

  function render(): void {
    const view = state.session.view();
    map.update(view.map);
    status.update(view.turn, view.phaseLabel, view.status);
    log.update(view.events);
    const idle =
      state.request === null && state.pending === null && view.outcome === 'playing';
    actions.update(state.session.options(), idle);
    dice.update(state.dice.mode, state.request, state.message);
    banner.textContent =
      view.outcome === 'playing'
        ? ''
        : `${t(view.outcome === 'won' ? 'play.over.won' : 'play.over.lost')} ${view.endReason ?? ''}`;
    banner.className = `banner ${view.outcome}`;
    actions.element.querySelector<HTMLButtonElement>('button:not([disabled])')?.focus();
  }

  function apply(next: PlayState): void {
    state = next;
    render();
    saveGame(ctx.backend, toSavedGame(meta, state, Date.now())).catch(() => {
      banner.textContent = t('play.saveError');
    });
  }

  const back = h('button', { class: 'link', onclick: ctx.go.games }, t('play.back'));
  const header = h(
    'header',
    { class: 'top' },
    h('strong', {}, t('app.title')),
    back,
    h(
      'span',
      { class: 'who' },
      t('game.mission', { id: saved.missionId, title: saved.name }),
    ),
  );
  const missionBox = h(
    'details',
    { class: 'mission-box' },
    h('summary', {}, t('play.briefing')),
    createMissionPanel(mission),
  );
  const centre = h(
    'section',
    { class: 'col centre' },
    banner,
    map.element,
    actions.element,
  );
  const side = h(
    'section',
    { class: 'col side' },
    status.element,
    dice.element,
    missionBox,
    log.element,
  );
  const main = h(
    'main',
    { id: 'main', class: 'play', tabindex: -1 },
    centre,
    side,
    rules.element,
  );
  ctx.root.replaceChildren(header, main);
  render();
}
