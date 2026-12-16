import { lookupRange, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { addHullDamage } from '../core/addHullDamage';
import { logEvent } from '../core/logEvent';
import { rollDice } from '../core/rollDice';
import { damageTubes } from './damageTubes';

/** Daño general al U-Boat (p. 19): casco, flak, tubos, motor o cañón de cubierta. */
export function applyGeneralDamage(state: GameState, dice: Dice): GameState {
  const roll = rollDice(state, dice, 1, 6, 'General damage');
  const result = lookupRange(
    roll.state.data.tables.uboatDamage.general,
    roll.values[0] as number,
  );
  const { sub } = roll.state;
  const note = (s: GameState, text: string) =>
    logEvent(s, RULES.uboatDamage, text, roll.record);
  switch (result) {
    case 'hull1':
      return addHullDamage(note(roll.state, 'General damage: hull'), 1);
    case 'flak':
      return note(
        { ...roll.state, sub: { ...sub, flakDamaged: true } },
        'Flak gun damaged',
      );
    case 'engine':
      return note(
        { ...roll.state, sub: { ...sub, engineDamaged: true } },
        'Engine damaged',
      );
    case 'deckGun':
      return note(
        { ...roll.state, sub: { ...sub, deckGunDamaged: true } },
        'Deck gun damaged',
      );
    case 'tubes2':
      return damageTubes(note(roll.state, 'General damage: up to 2 tubes'), dice, 2);
  }
}
