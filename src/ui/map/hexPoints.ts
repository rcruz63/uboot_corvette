import { HEX_SIZE } from './mapConstants';

/** Los 6 vértices del hex (lado plano arriba y abajo) como texto para `points`. */
export function hexPoints(cx: number, cy: number, size = HEX_SIZE): string {
  return [0, 1, 2, 3, 4, 5]
    .map((i) => {
      const angle = (Math.PI / 3) * i;
      return `${(cx + size * Math.cos(angle)).toFixed(1)},${(cy + size * Math.sin(angle)).toFixed(1)}`;
    })
    .join(' ');
}
