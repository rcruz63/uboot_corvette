import { h } from '../dom/h';
import type { Block } from './splitBlocks';
import { renderInline } from './renderInline';

function tableRow(cells: readonly string[], tag: 'th' | 'td'): HTMLElement {
  return h('tr', {}, ...cells.map((cell) => h(tag, {}, ...renderInline(cell))));
}

function renderTable(rows: readonly (readonly string[])[]): HTMLElement {
  const [head, ...body] = rows;
  const table = h(
    'table',
    {},
    h('thead', {}, tableRow(head ?? [], 'th')),
    h('tbody', {}, ...body.map((r) => tableRow(r, 'td'))),
  );
  return h('div', { class: 'table-wrap', tabindex: 0 }, table);
}

/** Un bloque de markdown como elemento del DOM. Los títulos bajan dos niveles dentro del panel. */
export function renderBlock(block: Block): HTMLElement {
  switch (block.kind) {
    case 'heading':
      return h(
        `h${Math.min(6, block.level + 2)}` as 'h4',
        {},
        ...renderInline(block.text),
      );
    case 'list':
      return h(
        block.ordered ? 'ol' : 'ul',
        {},
        ...block.items.map((item) => h('li', {}, ...renderInline(item))),
      );
    case 'table':
      return renderTable(block.rows);
    case 'p':
      return h('p', {}, ...renderInline(block.text));
  }
}
