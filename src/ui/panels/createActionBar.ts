import { h } from '../dom/h';
import type { ActionOption } from '../game/GameSession.types';
import { t } from '../i18n/t';

export interface ActionBarHandle {
  readonly element: HTMLElement;
  update(options: readonly ActionOption[], enabled: boolean): void;
}

function groupOptions(
  options: readonly ActionOption[],
): ReadonlyMap<string, readonly ActionOption[]> {
  const groups = new Map<string, ActionOption[]>();
  options.forEach((option) =>
    groups.set(option.group, [...(groups.get(option.group) ?? []), option]),
  );
  return groups;
}

function actionButton(
  item: ActionOption,
  enabled: boolean,
  onPick: (key: string) => void,
): HTMLElement {
  return h(
    'button',
    { class: 'action', disabled: !enabled, onclick: () => onPick(item.key) },
    item.label,
  );
}

function groupNode(
  name: string,
  items: readonly ActionOption[],
  enabled: boolean,
  onPick: (key: string) => void,
): HTMLElement {
  const buttons = items.map((item) => actionButton(item, enabled, onPick));
  return h('div', { class: `action-group g-${name}`, role: 'group' }, ...buttons);
}

/** Barra de acciones: solo las de `legalActions`, agrupadas. La UI no decide nada. */
export function createActionBar(onPick: (key: string) => void): ActionBarHandle {
  const body = h('div', { class: 'action-groups' });
  const element = h(
    'section',
    { class: 'action-bar', 'aria-label': t('play.actions') },
    h('h2', {}, t('play.actions')),
    body,
  );
  return {
    element,
    update(options, enabled) {
      if (options.length === 0) {
        return body.replaceChildren(h('p', { class: 'muted' }, t('play.noActions')));
      }
      const groups = [...groupOptions(options)].map(([name, items]) =>
        groupNode(name, items, enabled, onPick),
      );
      body.replaceChildren(...groups);
    },
  };
}
