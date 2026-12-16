import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createManualDice } from '../../../src/engine';
import { parseHexId, type Direction } from '../../../src/engine/hex';
import {
  applyAction,
  createGame,
  parseMissions,
  parseTables,
} from '../../../src/games/corvette';
import type {
  Action,
  GameData,
  GameState,
  MissionData,
  UBoat,
} from '../../../src/games/corvette';

// Datos reales de pago: solo existen en local (content-src/ no se sube). Sin ellos, las pruebas
// de tests/real/corvette se saltan solas. Otra carpeta con CORVETTE_DATA_DIR.
const DIR =
  process.env.CORVETTE_DATA_DIR ?? join(process.cwd(), 'content-src/data/corvette');

export const hasRealData =
  existsSync(join(DIR, 'tables.json')) && existsSync(join(DIR, 'missions.json'));

function readJson(name: string): unknown {
  return JSON.parse(readFileSync(join(DIR, name), 'utf8'));
}

export function realMissions(): readonly MissionData[] {
  return parseMissions(readJson('missions.json'));
}

export function realData(missionId: number): GameData {
  const mission = realMissions().find((m) => m.id === missionId);
  if (!mission) throw new Error(`Misión ${missionId} no encontrada`);
  return { tables: parseTables(readJson('tables.json')), mission };
}

export const hex = parseHexId;

export function dice(...values: number[]) {
  return createManualDice(values);
}

export function act(state: GameState, action: Action, values: number[] = []): GameState {
  const result = applyAction(state, action, createManualDice(values));
  if (!result.ok) throw new Error(`${action.type}: ${result.error.message}`);
  return result.state;
}

/** Misión recién preparada (SETUP hecho): fase 1, sin dados tirados, con parches del caso. */
export function mission(
  id: number,
  facing: Direction = 2,
  patch: Partial<GameState> = {},
): GameState {
  const made = act(createGame(realData(id), 1), { type: 'SETUP', facing });
  return { ...made, ...patch };
}

export function uboat(id: string, at: string, patch: Partial<UBoat> = {}): UBoat {
  return { id, hex: hex(at), dl: 1, damaged: false, surfaced: false, ...patch };
}

/** Misión en la fase 3 con `ap` AP y los elementos del caso (sin los de la misión). */
export function player(
  id: number,
  ap: number,
  patch: Partial<GameState> = {},
): GameState {
  return mission(id, 2, { phase: 'corvette', ap, uboats: [], dl0: 0, ...patch });
}
