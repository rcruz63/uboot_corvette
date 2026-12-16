import { h } from '../dom/h';
import { t } from '../i18n/t';
import type { AppContext } from './AppContext.types';

/** Cabecera común (usuario, volver, salir) y zona principal de cada pantalla. */
export function pageShell(
  ctx: AppContext,
  title: string,
  ...content: (Node | null)[]
): void {
  const back = h('button', { class: 'link', onclick: ctx.go.games }, t('nav.back'));
  const out = h('button', { class: 'link', onclick: ctx.go.logout }, t('nav.logout'));
  const header = h(
    'header',
    { class: 'top' },
    h('strong', {}, t('app.title')),
    back,
    h('span', { class: 'who' }, t('nav.user', { user: ctx.user })),
    out,
  );
  const main = h('main', { id: 'main', tabindex: -1 }, h('h1', {}, title), ...content);
  ctx.root.replaceChildren(header, main);
  main.focus();
}
