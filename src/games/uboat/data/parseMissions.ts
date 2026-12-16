import { z } from 'zod';
import { missionSchema } from './missionSchema';
import type { MissionData } from './data.types';

/** Valida el JSON con las misiones y comprueba que las rutas son hexes contiguos de la rejilla. */
export function parseMissions(json: unknown): readonly MissionData[] {
  return z.array(missionSchema).parse(json);
}
