import type { Dice } from '../../../engine';
import { directionBetween, formatHexId, hexEquals } from '../../../engine/hex';
import type { GameState, Ship } from '../state.types';
import { RULES } from '../ruleRefs';
import { applyForcedDive } from '../core/applyForcedDive';
import { endGame } from '../core/endGame';
import { isHexBlocked } from '../core/isHexBlocked';
import { logEvent } from '../core/logEvent';
import { removeShip } from '../core/removeShip';
import { rollDice } from '../core/rollDice';
import { updateShip } from '../core/updateShip';

function escape(state: GameState, ship: Ship): GameState {
  const gone = logEvent(
    removeShip(state, ship.id),
    RULES.merchants,
    `${ship.id} leaves the map`,
  );
  if (!state.data.mission.sinkKinds.includes('merchant')) return gone;
  return endGame(gone, 'lost', `${ship.id} escaped before being sunk`);
}

function advance(state: GameState, ship: Ship): GameState {
  const next = ship.route[ship.routeIndex + 1];
  if (!next) return escape(state, ship);
  if (isHexBlocked(state, next)) {
    return logEvent(
      state,
      RULES.merchants,
      `${ship.id} stays: ${formatHexId(next)} is blocked`,
    );
  }
  const after = ship.route[ship.routeIndex + 2] ?? next;
  const facing =
    directionBetween(next, after) ?? directionBetween(ship.hex, next) ?? ship.facing;
  const moved = updateShip(state, {
    ...ship,
    hex: next,
    facing,
    routeIndex: ship.routeIndex + 1,
  });
  const logged = logEvent(
    moved,
    RULES.merchants,
    `${ship.id} sails to ${formatHexId(next)}`,
  );
  return hexEquals(next, state.sub.hex) ? applyForcedDive(logged) : logged;
}

/**
 * Un mercante (p. 14): sano avanza 1 hex por su línea de puntos; dañado tira 1d6 y avanza con 4+.
 * No entra en un hex con otro barco. DUDA-MOTOR 4: el libro no fija el orden entre mercantes.
 */
export function moveMerchant(state: GameState, dice: Dice, shipId: string): GameState {
  const ship = state.ships.find((s) => s.id === shipId);
  if (!ship) return state;
  if (!ship.damaged) return advance(state, ship);
  const roll = rollDice(state, dice, 1, 6, `${ship.id} damaged movement`);
  const ok = (roll.values[0] as number) >= 4;
  const logged = logEvent(
    roll.state,
    RULES.merchants,
    `${ship.id} damaged: ${ok ? 'moves' : 'stays'}`,
    roll.record,
  );
  return ok ? advance(logged, ship) : logged;
}
