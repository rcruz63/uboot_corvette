import type { Direction } from './hex.types';

export function oppositeDirection(direction: Direction): Direction {
  return (((direction + 2) % 6) + 1) as Direction;
}
