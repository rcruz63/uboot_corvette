import { h } from '../dom/h';
import type { StatusRow } from '../game/GameSession.types';
import { t } from '../i18n/t';

export interface StatusHandle {
  readonly element: HTMLElement;
  update(turn: number, phase: string, rows: readonly StatusRow[]): void;
}

/** Hoja de estado de la partida (AP, DL, casco, tubos...) a partir de las filas del juego. */
export function createStatusPanel(): StatusHandle {
  const heading = h('p', { class: 'turn-line' });
  const list = h('dl', { class: 'status-list' });
  const element = h(
    'section',
    { class: 'status-panel', 'aria-label': t('play.status') },
    h('h2', {}, t('play.status')),
    heading,
    list,
  );
  return {
    element,
    update(turn, phase, rows) {
      heading.textContent = `${t('play.turn', { turn })} · ${t('play.phase', { phase })}`;
      list.replaceChildren(
        ...rows.flatMap((row) => [
          h('dt', {}, row.label),
          h('dd', { class: row.alert ? 'alert' : '' }, row.value),
        ]),
      );
    },
  };
}
