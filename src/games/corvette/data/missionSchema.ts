import { z } from 'zod';

// Esquema de una misión de Lone Corvette (p. 26-45 y mapas). Los datos reales van en
// content-src/data/corvette/missions.json (protegido); aquí solo la forma.

export const hexId = z.string().regex(/^[A-Z][0-9]{1,2}$/);
export const directionSchema = z.union([
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
  z.literal(6),
]);

export const objectiveKindSchema = z.enum([
  'escort',
  'rescue',
  'destroyAll',
  'destroyAndExit',
]);
export const eventKindSchema = z.enum([
  'heinkel',
  'none',
  'favourable',
  'escape2',
  'escape1',
  'escape3',
  'reinforce',
  'clearSkies',
]);

const merchantSchema = z.object({
  id: z.string(),
  hex: hexId,
  facing: directionSchema,
  /** Línea de puntos: del hex inicial al último hex del mapa. */
  route: z.array(hexId).min(1),
  /** Arista por la que sale del mapa desde el último hex (flecha verde). */
  exitFacing: directionSchema,
});

export const missionSchema = z.object({
  id: z.number().int().min(1),
  title: z.string(),
  page: z.number().int(),
  /** Hexes que existen por columna: letra -> [fila mínima, fila máxima]. */
  columns: z.record(z.string(), z.tuple([z.number().int(), z.number().int()])),
  land: z.array(hexId),
  corvette: hexId,
  merchants: z.array(merchantSchema),
  uboats: z.array(
    z.object({
      hex: hexId,
      dl: z.union([z.literal(1), z.literal(2), z.literal(3)]),
    }),
  ),
  /** U-Boats DL0 del track al empezar. */
  dl0: z.number().int().min(0),
  /** Máximo de U-Boats a la vez y valor N del suceso Reinforcement. */
  maxUboats: z.number().int().min(1),
  heinkel: z.array(z.object({ hex: hexId, facing: directionSchema })),
  objective: z.object({
    kind: objectiveKindSchema,
    targetHex: hexId.nullable(),
  }),
  events: z.array(
    z.object({ from: z.number().int(), to: z.number().int(), result: eventKindSchema }),
  ),
  /** Lecturas DUDOSAS de los mapas, para el panel de reglas. */
  doubts: z.array(z.string()),
});
