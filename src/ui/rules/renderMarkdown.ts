import { h } from '../dom/h';
import { renderBlock } from './renderBlock';
import { splitBlocks } from './splitBlocks';

/** Markdown de una sección como nodos del DOM, sin innerHTML. */
export function renderMarkdown(markdown: string): HTMLElement {
  return h('div', { class: 'md' }, ...splitBlocks(markdown).map(renderBlock));
}
