import { logEvent, rollDice, type Dice } from '../../../engine';
import type { GameState, UBoat } from '../state.types';
import { RULES } from '../ruleRefs';
import { nearestInView } from '../core/nearestInView';
import { updateUboat } from '../core/updateUboat';
import { damageShip } from '../damage/damageShip';

function repairAndDive(state: GameState, uboat: UBoat): GameState {
  const fixed = updateUboat(state, { ...uboat, damaged: false, surfaced: false });
  return logEvent(fixed, RULES.uboatDl3, `${uboat.id} repairs and dives`);
}

/**
 * Dado 1 de un DL3 (p. 17): en superficie dispara el cañón al barco más cercano con visión a
 * Rango 1-3 (5+ impacta). Sin objetivo, se repara y se sumerge. Sumergido: nada (vídeo 47:10).
 */
export function fireUboatGun(state: GameState, dice: Dice, uboat: UBoat): GameState {
  if (!uboat.surfaced)
    return logEvent(state, RULES.uboatDl3, `${uboat.id} is submerged: no effect`);
  const found = nearestInView(state, dice, uboat.hex, 3, `${uboat.id} gun target`);
  if (!found.ship) return repairAndDive(found.state, uboat);
  const roll = rollDice(found.state, dice, 1, 6, `${uboat.id} gun`);
  const needed = roll.state.data.tables.needs.uboatGun;
  const hit = (roll.values[0] as number) >= needed;
  const text = `${uboat.id} fires at ${found.ship.id}, needs ${needed}+: ${hit ? 'hit' : 'miss'}`;
  const logged = logEvent(roll.state, RULES.uboatDl3, text, roll.record);
  return hit ? damageShip(logged, dice, found.ship.id, `${uboat.id} gun`) : logged;
}
