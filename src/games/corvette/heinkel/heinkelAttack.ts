import type { Dice } from '../../../engine';
import { logEvent } from '../../../engine';
import { hexDistance } from '../../../engine/hex';
import type { GameState, Heinkel } from '../state.types';
import { RULES } from '../ruleRefs';
import { isSmokeHex } from '../core/isSmokeHex';
import { shipViews } from '../core/shipViews';
import { damageShip } from '../damage/damageShip';

/**
 * Ataque del Heinkel (p. 23): sin tirada de acierto, impacta a todos los barcos a Rango 0-1
 * con visión (solo la bloquea el humo en el hex del propio avión). Cada impacto: 2d6 de daño.
 * DUDA-MOTOR-C 10: el libro no fija el orden de los impactos; primero la corbeta.
 */
export function heinkelAttack(state: GameState, dice: Dice, plane: Heinkel): GameState {
  if (isSmokeHex(state, plane.hex)) {
    return logEvent(state, RULES.heinkel, `${plane.id} is in smoke: no attack`);
  }
  const ids = shipViews(state)
    .filter((s) => hexDistance(plane.hex, s.hex) <= 1)
    .map((s) => s.id);
  return ids.reduce((current, id) => damageShip(current, dice, id, plane.id), state);
}
