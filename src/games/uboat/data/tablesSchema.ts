import { z } from 'zod';

// Esquema de las tablas de tiradas (U-Boat p. 9-23). Los valores NO están en el código:
// viven en content-src/data/uboat/tables.json (protegido) y se validan aquí al cargar.

const rows = <T extends z.ZodType>(result: T) =>
  z.array(z.object({ from: z.number().int(), to: z.number().int(), result }));

const step = z.object({
  do: z.enum([
    'MOVE',
    'TURN',
    'TURN_IF_BLOCKED',
    'DEPTH_CHARGE',
    'FIRE',
    'FIRE_OR_DEPTH_CHARGE',
  ]),
  minDL: z.number().int().min(0).max(3).optional(),
});

const shipDamage = rows(z.enum(['none', 'damage', 'sunk']));

export const tablesSchema = z.object({
  shipDamage: z.object({
    merchant: shipDamage,
    corvette: shipDamage,
    destroyer: shipDamage,
  }),
  // Dado necesario por rango (p. 12): impacto de lado y de proa/popa.
  torpedoHit: z.object({
    side: rows(z.number().int()),
    endOn: rows(z.number().int()),
  }),
  deckGun: z.object({ closeNeeds: z.number().int(), farNeeds: z.number().int() }),
  detectionNeeds: z.object({
    surface: z.number().int(),
    periscope: z.number().int(),
    medium: z.number().int(),
    deep: z.number().int(),
  }),
  escortSteps: z.object({
    '1': z.array(step),
    '2': z.array(step),
    '3': z.array(step),
    '4': z.array(step),
    '5': z.array(step),
    '6': z.array(step),
  }),
  uboatDamage: z.object({
    main: rows(z.enum(['critical', 'hull', 'general', 'crew'])),
    critical: rows(z.enum(['destroyed', 'hull2', 'tubes3', 'double'])),
    general: rows(z.enum(['hull1', 'flak', 'tubes2', 'engine', 'deckGun'])),
    crew: rows(z.enum(['captain', 'sonar', 'engineer', 'weapons', 'lookout', 'medic'])),
    medicSaves: z.number().int(),
  }),
  b24: z.object({
    flakNeeds: z.number().int(),
    flakNeedsWithLookout: z.number().int(),
    attack: rows(z.enum(['hull2', 'damageTable', 'miss'])),
  }),
});
