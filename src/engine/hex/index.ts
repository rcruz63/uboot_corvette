// Utilidades de hexes comunes a los dos juegos.
export type { Hex, Direction, BoardSize } from './hex.types';
export { HEX_DIRECTIONS, ALL_DIRECTIONS } from './hexDirections';
export { hexNeighbor } from './hexNeighbor';
export { hexEquals } from './hexEquals';
export { hexKey } from './hexKey';
export { hexDistance } from './hexDistance';
export { hexRay } from './hexRay';
export { hexLine } from './hexLine';
export { hasLineOfSight } from './hasLineOfSight';
export { oppositeDirection } from './oppositeDirection';
export { turnDirection } from './turnDirection';
export { relativeBearing } from './relativeBearing';
export { parseHexId } from './parseHexId';
export { formatHexId } from './formatHexId';
export { isInBoard } from './isInBoard';
export { directionBetween } from './directionBetween';
