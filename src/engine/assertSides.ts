import { DiceValueError } from './DiceValueError';

// Un dado necesita al menos 2 caras enteras; evita tiradas absurdas por un error de datos.
export function assertSides(sides: number): void {
  if (Number.isInteger(sides) && sides >= 2) return;
  throw new DiceValueError(`Número de caras no válido: ${sides}`);
}
