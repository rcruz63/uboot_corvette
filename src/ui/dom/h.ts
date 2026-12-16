import { applyProp, type PropValue } from './applyProp';

export type Child = Node | string | null | false | undefined;
export type Props = Readonly<Record<string, PropValue>>;

/** Añade hijos a un nodo; los textos van como texto (nunca como HTML, así no hay inyección). */
export function appendChildren(parent: Node, children: readonly Child[]): void {
  const nodes = children.filter(
    (c): c is Node | string => c !== null && c !== false && c !== undefined,
  );
  nodes.forEach((child) =>
    parent.appendChild(
      typeof child === 'string' ? document.createTextNode(child) : child,
    ),
  );
}

/** Crea un elemento HTML: `h('button', { class: 'x', onclick: fn }, 'Texto')`. */
export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Props = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  Object.entries(props).forEach(([key, value]) => applyProp(el, key, value));
  appendChildren(el, children);
  return el;
}
