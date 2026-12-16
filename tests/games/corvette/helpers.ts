import { createManualDice, type Dice } from '../../../src/engine';
import { parseHexId, type Direction } from '../../../src/engine/hex';
import { applyAction, createGame, resolveAutomatic } from '../../../src/games/corvette';
import type {
  Action,
  GameData,
  GameState,
  Merchant,
  UBoat,
} from '../../../src/games/corvette';

/** Aplica una acción esperando que sea legal. */
export function act(state: GameState, action: Action, dice: Dice): GameState {
  const result = applyAction(state, action, dice);
  if (!result.ok) throw new Error(`${action.type}: ${result.error.message}`);
  return result.state;
}

/**
 * Partida con SETUP hecho y las fases 1-2 resueltas con `dice` (detección sin dados útiles +
 * mercantes). Se queda esperando al jugador con los AP tirados.
 */
export function startedGame(
  data: GameData,
  values: readonly number[],
  facing: Direction = 1,
  seed = 1,
): GameState {
  const dice = createManualDice(values);
  const ready = act(createGame(data, seed), { type: 'SETUP', facing }, dice);
  return resolveAutomatic(ready, dice);
}

/** Estado con un U-Boat nuevo (o cambiado) para montar un caso concreto. */
export function withUboat(
  state: GameState,
  hex: string,
  patch: Partial<UBoat> = {},
): GameState {
  const id = patch.id ?? `T${state.uboats.length + 1}`;
  const uboat: UBoat = {
    id,
    hex: parseHexId(hex),
    dl: 1,
    damaged: false,
    surfaced: false,
    ...patch,
  };
  return { ...state, uboats: [...state.uboats.filter((u) => u.id !== id), uboat] };
}

/** Estado en la fase 3 con `ap` AP y sin U-Boats (para probar acciones sueltas). */
export function playerTurn(state: GameState, ap: number): GameState {
  return { ...state, phase: 'corvette', ap, uboats: [], dl0: 0, detectionQueue: null };
}

/** Cambia el primer mercante (posición, PC...) para montar un caso concreto. */
export function withMerchant(state: GameState, patch: Partial<Merchant>): GameState {
  const first = state.merchants[0];
  if (!first) throw new Error('la misión no tiene mercantes');
  return { ...state, merchants: [{ ...first, ...patch }] };
}
