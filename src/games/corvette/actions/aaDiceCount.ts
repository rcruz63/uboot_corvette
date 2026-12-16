import type { Corvette } from '../state.types';

/** Dados de AA (p. 14): 2d6 por cañón sano y 1 dado menos en total si murió el artillero AA. */
export function aaDiceCount(corvette: Corvette): number {
  const healthy = corvette.aaDamaged.filter((damaged) => !damaged).length;
  const total = healthy * 2 - (corvette.crew.aaGunner ? 0 : 1);
  return Math.max(0, healthy === 0 ? 0 : total);
}
