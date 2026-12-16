import type { ContentFiles } from '../../auth/content.types';
import { ContentError } from '../../auth/ContentError';
import { parseMissions, parseTables, type GameData } from '../../games/uboat';
import { readJsonFile } from './readJsonFile';

/** Tablas y misión de Lone U-Boat, validadas con zod por el motor. */
export function loadUboatData(files: ContentFiles, missionId: number): GameData {
  const missions = parseMissions(readJsonFile(files, 'data/uboat/missions.json'));
  const mission = missions.find((m) => m.id === missionId);
  if (!mission) throw new ContentError('invalid_content', `misión ${missionId}`);
  return { tables: parseTables(readJsonFile(files, 'data/uboat/tables.json')), mission };
}
