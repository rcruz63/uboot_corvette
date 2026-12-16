import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseMissions, parseTables } from '../../src/games/uboat';
import type { GameData, MissionData } from '../../src/games/uboat';

// Datos reales de pago: solo existen en local (content-src/ no se sube). Sin ellos, las pruebas
// de tests/real/ se saltan solas. Se puede apuntar a otra carpeta con UBOAT_DATA_DIR.
const DIR = process.env.UBOAT_DATA_DIR ?? join(process.cwd(), 'content-src/data/uboat');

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
