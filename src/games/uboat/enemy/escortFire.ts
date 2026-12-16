import type { Dice } from '../../../engine';
import { hexDistance } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { canSee } from '../core/canSee';
import { logEvent } from '../core/logEvent';
import { setDetection } from '../core/setDetection';
import { applyCriticalHit } from '../damage/applyCriticalHit';

/**
 * FIRE (p. 18): solo con el U-Boat en Superficie, línea de visión y Rango 1-3. DL pasa a 3 y se
 * trata como Impacto Crítico (resultado 1 de la tabla de daño, se tira en el subcuadro).
 */
export function escortFire(state: GameState, dice: Dice, shipId: string): GameState {
  const ship = state.ships.find((s) => s.id === shipId);
  if (!ship || state.sub.depth !== 'surface') return state;
  const range = hexDistance(ship.hex, state.sub.hex);
  if (range < 1 || range > 3 || !canSee(state, ship.hex, state.sub.hex)) return state;
  const hot = setDetection(state, 3, RULES.escortFire, `${ship.id} opens fire`);
  const fired = logEvent(
    hot,
    RULES.escortFire,
    `${ship.id} fires at range ${range}: critical hit`,
  );
  return applyCriticalHit(fired, dice);
}
