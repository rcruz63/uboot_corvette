import type { Dice } from '../../../engine';
import { hexDistance } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { logEvent } from '../core/logEvent';
import { rollDice } from '../core/rollDice';
import { setDetection } from '../core/setDetection';
import { damageShip } from '../damage/damageShip';
import { spendAp } from './spendAp';

/**
 * FIRE DECK GUN (p. 11): 2d6, Rango 1-2 acierta con el número de la tabla y Rango 3 con el
 * siguiente. Al acertar, DL = 3 de inmediato y 1d6 en la tabla de daño del barco.
 */
export function applyFireDeckGun(
  state: GameState,
  dice: Dice,
  targetId: string,
): GameState {
  const target = state.ships.find((s) => s.id === targetId);
  if (!target) return state;
  const paid = spendAp(state, 'FIRE_DECK_GUN');
  const range = hexDistance(state.sub.hex, target.hex);
  const { closeNeeds, farNeeds } = state.data.tables.deckGun;
  const needed = range >= 3 ? farNeeds : closeNeeds;
  const roll = rollDice(paid, dice, 2, 6, `Deck gun at ${target.id}`);
  const total = roll.values.reduce((a, b) => a + b, 0);
  const hit = total >= needed;
  const text = `Deck gun at ${target.id}, range ${range}, needs ${needed}+: ${hit ? 'hit' : 'miss'}`;
  const logged = logEvent(roll.state, RULES.deckGun, text, roll.record);
  if (!hit) return logged;
  return damageShip(
    setDetection(logged, 3, RULES.deckGun, 'Deck gun fired'),
    dice,
    target.id,
  );
}
