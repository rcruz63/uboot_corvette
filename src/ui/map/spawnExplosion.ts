import { s } from '../dom/s';
import { hexCenter } from './hexCenter';

/**
 * Explosión simple sobre un hex: un anillo y un destello que crecen y se apagan (CSS). Con
 * `prefers-reduced-motion` el CSS la deja quieta y breve; el nodo se quita siempre al terminar.
 */
export function spawnExplosion(layer: SVGElement, hex: string): void {
  const { x, y } = hexCenter(hex);
  const boom = s(
    'g',
    { class: 'boom', transform: `translate(${x} ${y})`, 'aria-hidden': 'true' },
    s('circle', { class: 'boom-flash', r: 18 }),
    s('circle', { class: 'boom-ring', r: 18 }),
  );
  layer.appendChild(boom);
  setTimeout(() => boom.remove(), 900);
}
