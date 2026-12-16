import { logEvent, lookupRange, rollDice, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { endGame } from '../core/endGame';
import { sumOf } from '../core/sumOf';
import { updateMerchant } from '../core/updateMerchant';

/**
 * Un impacto en un mercante (p. 16): 2d6; con 6+ pierde 1 PC y con 0 PC se hunde, y entonces
 * se pierde la partida (p. 11: había que escoltarlo).
 */
export function damageMerchant(
  state: GameState,
  dice: Dice,
  merchantId: string,
  source: string,
): GameState {
  const merchant = state.merchants.find((m) => m.id === merchantId);
  if (!merchant || state.status !== 'playing') return state;
  const roll = rollDice(state, dice, 2, 6, `${merchantId} damage (${source})`);
  const total = sumOf(roll.values);
  const result = lookupRange(roll.state.data.tables.shipDamage.merchant, total);
  const logged = logEvent(
    roll.state,
    RULES.shipDamage,
    `${merchantId} ${source}: roll ${total} = ${result}`,
    roll.record,
  );
  if (result === 'minor') return logged;
  const hp = merchant.hp - 1;
  if (hp > 0) return updateMerchant(logged, { ...merchant, hp });
  const gone = {
    ...logged,
    merchants: logged.merchants.filter((m) => m.id !== merchantId),
  };
  return endGame(gone, 'lost', `${merchantId} was sunk`);
}
