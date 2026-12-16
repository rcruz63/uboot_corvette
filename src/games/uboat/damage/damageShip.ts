import { lookupRange, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { checkObjective } from '../core/checkObjective';
import { logEvent } from '../core/logEvent';
import { removeShip } from '../core/removeShip';
import { rollDice } from '../core/rollDice';
import { updateShip } from '../core/updateShip';

/**
 * Un impacto (torpedo o cañón) en un barco aliado: 1d6 en su tabla de daño (p. 11).
 * "Dañado" marca el barco; si ya lo estaba, se hunde y sale del mapa.
 */
export function damageShip(state: GameState, dice: Dice, shipId: string): GameState {
  const ship = state.ships.find((s) => s.id === shipId);
  if (!ship) return state;
  const roll = rollDice(state, dice, 1, 6, `Damage to ${ship.id}`);
  const rows = roll.state.data.tables.shipDamage[ship.kind];
  const outcome = lookupRange(rows, roll.values[0] as number);
  const sinks = outcome === 'sunk' || (outcome === 'damage' && ship.damaged);
  if (outcome === 'none')
    return logEvent(
      roll.state,
      RULES.shipDamage,
      `${ship.id}: no relevant damage`,
      roll.record,
    );
  if (!sinks) {
    const hurt = updateShip(roll.state, { ...ship, damaged: true });
    return logEvent(hurt, RULES.shipDamage, `${ship.id}: damaged`, roll.record);
  }
  const gone = logEvent(
    removeShip(roll.state, ship.id),
    RULES.shipDamage,
    `${ship.id}: sunk`,
    roll.record,
  );
  return checkObjective(gone);
}
