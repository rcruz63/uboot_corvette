import { z } from 'zod';

// Esquema de una misión (U-Boat p. 24-43 y mapas). Los datos reales van en
// content-src/data/uboat/missions.json (protegido); aquí solo la forma.

const hexId = z.string().regex(/^[A-Z][0-9]{1,2}$/);
const direction = z.union([
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
  z.literal(6),
]);

export const shipKindSchema = z.enum(['merchant', 'corvette', 'destroyer']);
export const depthSchema = z.enum(['surface', 'periscope', 'medium', 'deep']);

const shipSchema = z.object({
  id: z.string(),
  kind: shipKindSchema,
  hex: hexId,
  facing: direction,
  /** Línea de puntos del mercante, de su hex inicial al último hex del mapa. */
  route: z.array(hexId),
});

export const missionSchema = z.object({
  id: z.number().int().min(1),
  title: z.string(),
  board: z.object({ cols: z.number().int(), rows: z.number().int() }),
  land: z.array(hexId),
  shallow: z.array(hexId),
  anchor: hexId,
  uboat: z.object({
    hex: hexId,
    /** null = a elegir por el jugador. */
    depth: depthSchema.nullable(),
    detection: z.number().int().min(0).max(3),
  }),
  uboatExit: hexId.nullable(),
  targetHex: hexId.nullable(),
  ships: z.array(shipSchema),
  sinkKinds: z.array(shipKindSchema),
  hasB24: z.boolean(),
  loseAtDetection: z.number().int().nullable(),
  events: z.array(
    z.object({
      from: z.number().int(),
      to: z.number().int(),
      result: z.enum(['b24', 'detection', 'radio', 'pressure', 'silence']),
    }),
  ),
  /** Lecturas DUDOSAS de la transcripción, para que el panel de reglas las muestre. */
  doubts: z.array(z.string()),
});
