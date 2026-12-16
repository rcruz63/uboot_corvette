import { createManualDice } from '../../src/engine';
import { formatHexId, parseHexId, type Direction } from '../../src/engine/hex';
import { applyAction, createGame } from '../../src/games/uboat';
import type { Action, Depth, GameState, Ship } from '../../src/games/uboat';
import { realData } from './realData';

// Ayudantes de las partidas del vídeo (Misión 2, video-uboat-casos.es.md). Los casos del vídeo
// no dan todas las posiciones: se construyen las mínimas para reproducir cada tirada.

export const hex = parseHexId;

export function ship(
  id: string,
  kind: Ship['kind'],
  at: string,
  facing: Direction,
  damaged = false,
): Ship {
  return { id, kind, hex: hex(at), facing, damaged, route: [], routeIndex: 0 };
}

/** Misión 2 recién preparada: U-Boat en `depth`, mirando al N, fase del jugador con `ap` AP. */
export function mission2(depth: Depth, ap: number | null = null): GameState {
  const setup: Action = { type: 'SETUP', facing: 1, depth };
  const made = applyAction(createGame(realData(2), 1), setup, createManualDice([]));
  if (!made.ok) throw new Error(made.error.message);
  return { ...made.state, ap };
}

/** Misma partida con los barcos y el U-Boat colocados donde pide el caso. */
export function placed(
  state: GameState,
  ships: readonly Ship[],
  subAt?: string,
  patch: Partial<GameState> = {},
): GameState {
  const sub = subAt ? { ...state.sub, hex: hex(subAt) } : state.sub;
  return { ...state, ships, sub, ...patch };
}

export function where(state: GameState, id: string): string {
  const found = state.ships.find((s) => s.id === id);
  return found ? `${formatHexId(found.hex)}/${found.facing}` : 'gone';
}

export function dice(...values: number[]) {
  return createManualDice(values);
}

export function act(state: GameState, action: Action, values: number[] = []): GameState {
  const result = applyAction(state, action, createManualDice(values));
  if (!result.ok) throw new Error(`${action.type}: ${result.error.message}`);
  return result.state;
}
