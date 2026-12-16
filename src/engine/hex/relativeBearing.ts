import type { Direction, Hex } from './hex.types';
import { hexToPixel } from './hexToPixel';

/**
 * Ángulo en grados, en (-180, 180], entre hacia donde mira `facing` y el rumbo a `target`.
 * Positivo = el objetivo queda a la derecha (horario). Los libros dicen "gira hacia el lado
 * de menor ángulo" (U-Boat p. 17); 0 = mirando directo, 180 = justo al contrario.
 * Se redondea a 1e-6 para que las comparaciones exactas (0 y 180) no fallen por el flotante.
 */
export function relativeBearing(from: Hex, target: Hex, facing: Direction): number {
  const a = hexToPixel(from);
  const b = hexToPixel(target);
  const bearing = (Math.atan2(b.x - a.x, a.y - b.y) * 180) / Math.PI;
  const raw = bearing - (facing - 1) * 60;
  const wrapped = ((((raw + 180) % 360) + 360) % 360) - 180;
  const rounded = Math.round(wrapped * 1e6) / 1e6;
  return rounded === -180 ? 180 : rounded;
}
