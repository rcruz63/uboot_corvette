import { z } from 'zod';

// Lore de las misiones (content-src/data/lore/<juego>.es.json, cifrado en content/). Se valida al cargar.
export const loreSchema = z.object({
  version: z.literal(1),
  game: z.enum(['uboat', 'corvette']),
  background: z.string(),
  missions: z.array(
    z.object({
      id: z.number().int(),
      title: z.string(),
      region: z.string(),
      briefing: z.string(),
      objective: z.string(),
      notes: z.array(z.string()),
    }),
  ),
});

export type Lore = z.infer<typeof loreSchema>;
export type MissionLore = Lore['missions'][number];

/** Lo que la UI muestra de una misión al elegirla y durante la partida. */
export interface MissionInfo {
  readonly id: number;
  readonly title: string;
  readonly region: string;
  readonly briefing: string;
  readonly objective: string;
  readonly notes: readonly string[];
}
