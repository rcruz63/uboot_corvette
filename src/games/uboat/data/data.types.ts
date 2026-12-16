import type { z } from 'zod';
import type { missionSchema, depthSchema, shipKindSchema } from './missionSchema';
import type { tablesSchema } from './tablesSchema';

// Tipos de los datos protegidos, derivados de los esquemas (una sola fuente de verdad).
export type MissionData = z.infer<typeof missionSchema>;
export type TablesData = z.infer<typeof tablesSchema>;
export type Depth = z.infer<typeof depthSchema>;
export type ShipKind = z.infer<typeof shipKindSchema>;

/** Todo lo que el motor necesita leer de los libros para jugar una misión. */
export interface GameData {
  readonly tables: TablesData;
  readonly mission: MissionData;
}
