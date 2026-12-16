import { h } from '../dom/h';
import { t } from '../i18n/t';
import { findRuleSection } from '../rules/findRuleSection';
import { renderMarkdown } from '../rules/renderMarkdown';
import type { Section } from '../rules/Section.types';
import { searchSections } from '../rules/searchSections';

export interface RulesHandle {
  readonly element: HTMLElement;
  /** Abre la sección que explica una regla del registro (o avisa de que falta el enlace). */
  openRule(ruleId: string): void;
}

/**
 * Panel lateral de reglas en español, siempre disponible, con búsqueda. Muestra un índice
 * (o los resultados) y, al elegir una sección, su texto.
 */
export function createRulesPanel(sections: readonly Section[]): RulesHandle {
  const input = h('input', { type: 'search', id: 'rules-search', autocomplete: 'off' });
  const body = h('div', { class: 'rules-body', tabindex: -1 });
  const element = h(
    'aside',
    { class: 'rules-panel', 'aria-label': t('rules.title'), id: 'rules-panel' },
    h('h2', {}, t('rules.title')),
    h('label', { for: 'rules-search' }, t('rules.search')),
    input,
    body,
  );

  function showList(): void {
    const found = searchSections(sections, input.value);
    if (sections.length === 0)
      return body.replaceChildren(h('p', {}, t('rules.noContent')));
    if (found.length === 0) return body.replaceChildren(h('p', {}, t('rules.noResults')));
    const items = found.map((section) =>
      h(
        'li',
        {},
        h(
          'button',
          { class: 'link', onclick: () => showSection(section) },
          section.title,
        ),
      ),
    );
    body.replaceChildren(h('ul', { class: 'rules-list' }, ...items));
  }

  function showSection(section: Section): void {
    const back = h(
      'button',
      { class: 'link', onclick: showList },
      `← ${t('rules.back')}`,
    );
    body.replaceChildren(back, h('h3', {}, section.title), renderMarkdown(section.body));
    body.scrollTop = 0;
    body.focus();
  }

  function openRule(ruleId: string): void {
    const section = findRuleSection(ruleId, sections);
    if (section) return showSection(section);
    body.replaceChildren(h('p', { class: 'warn' }, t('rules.missing', { id: ruleId })));
  }

  input.addEventListener('input', showList);
  showList();
  return { element, openRule };
}
