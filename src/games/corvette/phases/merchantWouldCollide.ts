import { hexEquals } from '../../../engine/hex';
import type { GameState } from '../state.types';

/** ¿Algún mercante entraría en el hex de la corbeta en su próximo avance? (colisión, p. 11) */
export function merchantWouldCollide(state: GameState): boolean {
  return state.merchants.some((m) => {
    const next = m.route[m.routeIndex + 1];
    return next !== undefined && hexEquals(next, state.corvette.hex);
  });
}
