import { logEvent, rollDice, type Dice } from '../../../engine';
import { directionBetween, formatHexId, hexEquals, type Hex } from '../../../engine/hex';
import type { GameState, Merchant } from '../state.types';
import { RULES } from '../ruleRefs';
import { checkObjective } from '../core/checkObjective';
import { endGame } from '../core/endGame';
import { merchantAt } from '../core/merchantAt';
import { updateMerchant } from '../core/updateMerchant';
import { ramUboats } from './ramUboats';

function leave(state: GameState, ship: Merchant): GameState {
  const gone = { ...state, merchants: state.merchants.filter((m) => m.id !== ship.id) };
  const logged = logEvent(
    { ...gone, escaped: gone.escaped + 1 },
    RULES.merchants,
    `${ship.id} leaves the map (escorted)`,
  );
  return checkObjective(logged);
}

function sail(state: GameState, dice: Dice, ship: Merchant, next: Hex): GameState {
  const after = ship.route[ship.routeIndex + 2];
  const facing = after ? directionBetween(next, after) : ship.exitFacing;
  const moved = {
    ...ship,
    hex: next,
    facing: facing ?? ship.facing,
    routeIndex: ship.routeIndex + 1,
  };
  const logged = logEvent(
    updateMerchant(state, moved),
    RULES.merchants,
    `${ship.id} sails to ${formatHexId(next)}`,
  );
  return ramUboats(logged, dice, next, ship.id);
}

function advance(state: GameState, dice: Dice, ship: Merchant): GameState {
  const next = ship.route[ship.routeIndex + 1];
  if (!next) return leave(state, ship);
  // DUDA-MOTOR-C 1: el libro dice a la vez "no entra en hex de otro barco" y "mismo hex que la
  // corbeta = derrota" (p. 11). Se aplica la colisión con la corbeta; con otro mercante, se queda.
  if (hexEquals(next, state.corvette.hex)) {
    return endGame(state, 'lost', `${ship.id} collided with the Corvette`);
  }
  if (merchantAt(state, next))
    return logEvent(
      state,
      RULES.merchants,
      `${ship.id} stays: ${formatHexId(next)} is occupied`,
    );
  return sail(state, dice, ship, next);
}

/**
 * Un mercante (p. 11): con 3 PC avanza 1 hex por su línea de puntos; con 2 PC tira 1d6 y avanza
 * con 2+; con 1 PC, con 3+ (tabla `merchantMove`). Al terminar la línea sale del mapa.
 */
export function moveMerchant(
  state: GameState,
  dice: Dice,
  merchantId: string,
): GameState {
  const ship = state.merchants.find((m) => m.id === merchantId);
  if (!ship || state.status !== 'playing') return state;
  if (ship.hp >= 3) return advance(state, dice, ship);
  const needed = state.data.tables.merchantMove[ship.hp === 2 ? '2' : '1'];
  const roll = rollDice(state, dice, 1, 6, `${ship.id} damaged movement`);
  const ok = (roll.values[0] as number) >= needed;
  const text = `${ship.id} (${ship.hp} PC) needs ${needed}+: ${ok ? 'moves' : 'stays'}`;
  const logged = logEvent(roll.state, RULES.merchants, text, roll.record);
  return ok ? advance(logged, dice, ship) : logged;
}
