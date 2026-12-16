import type { Dice } from '../../../engine';
import { hexDistance } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { logEvent } from '../core/logEvent';
import { rollDice } from '../core/rollDice';
import { damageUboat } from '../damage/damageUboat';

/**
 * DEPTH CHARGE (p. 18): solo si el U-Boat no está en Superficie y a Rango 0-1. Impacto
 * automático: corbeta 1d6, destructor 2d6 quedándose el menor, en la tabla de daño del U-Boat.
 */
export function depthCharge(state: GameState, dice: Dice, shipId: string): GameState {
  const ship = state.ships.find((s) => s.id === shipId);
  if (!ship || state.sub.depth === 'surface') return state;
  if (hexDistance(ship.hex, state.sub.hex) > 1) return state;
  const count = ship.kind === 'destroyer' ? 2 : 1;
  const roll = rollDice(state, dice, count, 6, `${ship.id} depth charge`);
  const value = Math.min(...roll.values);
  const hit = logEvent(
    roll.state,
    RULES.depthCharge,
    `${ship.id} drops depth charges: ${value}`,
    roll.record,
  );
  return damageUboat(hit, dice, 'depth charge', value);
}
