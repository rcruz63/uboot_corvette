export type TurnDecision = 'none' | 'random' | 'toward';

/**
 * Qué hace un escolta o B24 al girar hacia su objetivo (p. 17, 22; vídeo 10:46-11:36):
 * - mismo hex que el objetivo: al azar solo si está bloqueado;
 * - mirando directo (0º): gira solo si está bloqueado, y al azar;
 * - mirando justo al contrario (180º): al azar siempre;
 * - en cualquier otro caso: hacia el lado de menor ángulo.
 */
export function decideTurn(
  sameHex: boolean,
  bearing: number,
  blocked: boolean,
): TurnDecision {
  if (sameHex) return blocked ? 'random' : 'none';
  if (bearing === 0) return blocked ? 'random' : 'none';
  if (Math.abs(bearing) === 180) return 'random';
  return 'toward';
}
