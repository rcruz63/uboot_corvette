import type { z } from 'zod';
import type { missionSchema } from './missionSchema';
import type { tablesSchema } from './tablesSchema';

// Tipos de los datos protegidos, derivados de los esquemas (una sola fuente de verdad).
export type MissionData = z.infer<typeof missionSchema>;
export type TablesData = z.infer<typeof tablesSchema>;
export type MissionEvent = MissionData['events'][number]['result'];
export type CorvetteDamage = TablesData['shipDamage']['corvette'][number]['result'];
export type CrewRole = TablesData['crewRoll'][number]['result'];

/** Todo lo que el motor necesita leer de los libros para jugar una misión. */
export interface GameData {
  readonly tables: TablesData;
  readonly mission: MissionData;
}
