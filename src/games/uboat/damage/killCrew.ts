import { lookupRange, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { logEvent } from '../core/logEvent';
import { rollDice } from '../core/rollDice';

/**
 * Tripulación KIA (p. 19): 1d6 elige tripulante. Ya muerto: nada. Con el Médico vivo (y el
 * afectado no es él) 1d6 y con el número de la tabla o más se salva; si no, muere sin tirada.
 */
export function killCrew(state: GameState, dice: Dice): GameState {
  const roll = rollDice(state, dice, 1, 6, 'Crew casualty');
  const { uboatDamage } = roll.state.data.tables;
  const role = lookupRange(uboatDamage.crew, roll.values[0] as number);
  if (!roll.state.sub.crew[role]) {
    return logEvent(roll.state, RULES.uboatDamage, `${role}: already KIA`, roll.record);
  }
  const medicHelps = role !== 'medic' && roll.state.sub.crew.medic;
  const save = medicHelps
    ? rollDice(roll.state, dice, 1, 6, `Medic saves ${role}`)
    : undefined;
  const saved =
    save !== undefined && (save.values[0] as number) >= uboatDamage.medicSaves;
  const base = save ? save.state : roll.state;
  if (saved)
    return logEvent(base, RULES.uboatDamage, `${role}: saved by the medic`, save?.record);
  const crew = { ...base.sub.crew, [role]: false };
  const dead = { ...base, sub: { ...base.sub, crew } };
  return logEvent(dead, RULES.uboatDamage, `${role}: KIA`, roll.record);
}
