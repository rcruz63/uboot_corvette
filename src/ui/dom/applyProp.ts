export type PropValue = string | number | boolean | EventListener | undefined;

/** Aplica una propiedad a un elemento: `class`, `onclick` (evento) o atributo normal. */
export function applyProp(el: Element, key: string, value: PropValue): void {
  if (value === undefined || value === false) return;
  if (typeof value === 'function') {
    el.addEventListener(key.slice(2).toLowerCase(), value);
    return;
  }
  el.setAttribute(key, value === true ? '' : String(value));
}
