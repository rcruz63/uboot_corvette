import { z } from 'zod';
import { missionSchema } from './missionSchema';
import type { MissionData } from './data.types';

/** Valida el JSON con las misiones en la frontera: nunca se asume correcto. */
export function parseMissions(json: unknown): readonly MissionData[] {
  return z.array(missionSchema).parse(json);
}
