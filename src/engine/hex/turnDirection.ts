import type { Direction } from './hex.types';

/** Gira una arista (60º). Derecha = sentido horario (1 -> 2), izquierda = antihorario. */
export function turnDirection(direction: Direction, side: 'left' | 'right'): Direction {
  const step = side === 'right' ? 1 : 5;
  return (((direction - 1 + step) % 6) + 1) as Direction;
}
