import type { GameEvent } from '../../engine';
import { h } from '../dom/h';
import { describeEvent } from '../game/describeEvent';
import { translateResult } from '../game/translateResult';
import { t } from '../i18n/t';

export interface RollLogHandle {
  readonly element: HTMLElement;
  update(events: readonly GameEvent[]): void;
}

function diceText(event: GameEvent): string | null {
  const { roll } = event;
  if (!roll) return null;
  return t('play.rolled', {
    count: roll.values.length,
    sides: roll.sides,
    values: roll.values.join(', '),
  });
}

function entry(event: GameEvent, onRule: (ruleId: string) => void): HTMLElement {
  const dice = diceText(event);
  const rule = h(
    'button',
    {
      class: 'link rule-ref',
      onclick: () => onRule(event.rule.id),
      title: t('play.openRule', { id: event.rule.id, page: event.rule.page }),
    },
    `${event.rule.id} · ${t('play.page', { page: event.rule.page })}`,
  );
  return h(
    'li',
    { class: event.roll ? 'has-roll' : '' },
    h('span', { class: 'seq' }, `${event.turn}.${event.seq}`),
    dice
      ? h(
          'strong',
          { class: 'dice' },
          dice,
          event.roll ? ` — ${translateResult(event.roll.purpose)}` : '',
        )
      : null,
    h('span', { class: 'result' }, describeEvent(event)),
    rule,
  );
}

/** Registro de tiradas: dados, valores, regla aplicada (id + página, abre el panel) y resultado. */
export function createRollLog(onRule: (ruleId: string) => void): RollLogHandle {
  const list = h('ol', { class: 'log-list', 'aria-live': 'polite' });
  const empty = h('p', { class: 'muted' }, t('play.logEmpty'));
  const scroller = h('div', { class: 'log-scroll', tabindex: 0 }, empty, list);
  const element = h(
    'section',
    { class: 'roll-log', 'aria-label': t('play.log') },
    h('h2', {}, t('play.log')),
    scroller,
  );
  return {
    element,
    update(events) {
      empty.hidden = events.length > 0;
      list.replaceChildren(...events.map((event) => entry(event, onRule)));
      scroller.scrollTop = scroller.scrollHeight;
    },
  };
}
