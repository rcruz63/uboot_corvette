import { h } from '../dom/h';
import type { MissionInfo } from '../game/lore.types';
import { t } from '../i18n/t';

/** Descripción de la misión (lore y objetivo): consultable durante la partida y al elegirla. */
export function createMissionPanel(mission: MissionInfo | undefined): HTMLElement {
  if (!mission) return h('div', { class: 'mission-info' });
  return h(
    'div',
    { class: 'mission-info' },
    h('p', { class: 'region' }, mission.region),
    h('p', {}, mission.briefing),
    h('p', {}, h('strong', {}, `${t('new.objective')}: `), mission.objective),
    mission.notes.length > 0
      ? h('ul', {}, ...mission.notes.map((note) => h('li', {}, note)))
      : null,
  );
}
