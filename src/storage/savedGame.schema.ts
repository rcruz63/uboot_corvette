import { z } from 'zod';

// Partida guardada en IndexedDB. Nunca lleva datos de los libros (el motor los excluye al
// serializar): solo el estado, los dados y los metadatos. Se valida siempre al cargar.

export const savedGameSchema = z.object({
  id: z.string().min(1),
  user: z.string().min(1),
  game: z.enum(['uboat', 'corvette']),
  missionId: z.number().int().min(1),
  name: z.string(),
  createdAt: z.number(),
  updatedAt: z.number(),
  turn: z.number().int(),
  /** JSON del estado del motor (`serializeState`). El motor lo vuelve a validar al restaurar. */
  state: z.string(),
  /** Estado del generador con semilla: la secuencia sigue exactamente donde se quedó. */
  seeded: z.object({ seed: z.number(), state: z.number(), rollCount: z.number() }),
  diceMode: z.enum(['auto', 'manual']),
  /** Valores manuales ya tecleados y aún sin gastar. */
  manualQueue: z.array(z.number().int()),
});

export type SavedGame = z.infer<typeof savedGameSchema>;

export const exportSchema = z.object({
  format: z.literal('uboot-corvette-game'),
  version: z.literal(1),
  game: savedGameSchema,
});
