import type { Direction, Hex } from './hex.types';
import { hexNeighbor } from './hexNeighbor';

/** Los `length` hexes que siguen a `from` en línea recta hacia `direction` (sin incluir `from`). */
export function hexRay(from: Hex, direction: Direction, length: number): readonly Hex[] {
  const ray: Hex[] = [];
  let current = from;
  for (let step = 0; step < length; step += 1) {
    current = hexNeighbor(current, direction);
    ray.push(current);
  }
  return ray;
}
