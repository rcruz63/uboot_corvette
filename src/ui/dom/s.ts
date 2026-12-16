import { applyProp } from './applyProp';
import { appendChildren, type Child, type Props } from './h';

const NS = 'http://www.w3.org/2000/svg';

/** Crea un elemento SVG: `s('circle', { cx: 5, r: 2 })`. */
export function s(tag: string, props: Props = {}, ...children: Child[]): SVGElement {
  const el = document.createElementNS(NS, tag);
  Object.entries(props).forEach(([key, value]) => applyProp(el, key, value));
  appendChildren(el, children);
  return el;
}
