import { z } from 'zod';
import { depthSchema, shipKindSchema } from './missionSchema';

// Esquema de la partida guardada (sin `data`: los datos de pago no se guardan con la partida).
const hex = z.object({ q: z.number().int(), r: z.number().int() });
const direction = z.union([
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
  z.literal(6),
]);
const tube = z.enum(['loaded', 'empty', 'damaged']);
const detection = z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]);

const submarine = z.object({
  hex,
  facing: direction,
  depth: depthSchema,
  hull: z.number().int().min(0).max(4),
  tubes: z.array(tube).length(5),
  engineDamaged: z.boolean(),
  flakDamaged: z.boolean(),
  deckGunDamaged: z.boolean(),
  crew: z.object({
    captain: z.boolean(),
    sonar: z.boolean(),
    engineer: z.boolean(),
    weapons: z.boolean(),
    lookout: z.boolean(),
    medic: z.boolean(),
  }),
});

const ship = z.object({
  id: z.string(),
  kind: shipKindSchema,
  hex,
  facing: direction,
  damaged: z.boolean(),
  route: z.array(hex),
  routeIndex: z.number().int().min(0),
});

const event = z.object({
  seq: z.number().int(),
  turn: z.number().int(),
  phase: z.string(),
  rule: z.object({ id: z.string(), page: z.number() }),
  roll: z
    .object({ sides: z.number(), values: z.array(z.number()), purpose: z.string() })
    .optional(),
  result: z.string(),
});

export const stateSchema = z.object({
  seed: z.number(),
  rollCount: z.number().int().min(0),
  turn: z.number().int().min(1),
  phase: z.enum([
    'setup',
    'uboat',
    'merchants',
    'detection',
    'escorts',
    'bombers',
    'events',
    'ended',
  ]),
  sub: submarine,
  ships: z.array(ship),
  planes: z.array(z.object({ id: z.string(), hex, facing: direction })),
  nextPlaneNumber: z.number().int(),
  detection,
  ap: z.number().int().min(0).nullable(),
  forcedDivePenalty: z.boolean(),
  depthChanged: z.boolean(),
  targetReached: z.boolean(),
  escortQueue: z.array(z.object({ id: z.string(), distance: z.number() })).nullable(),
  pending: z
    .object({ kind: z.literal('escortOrder'), candidates: z.array(z.string()) })
    .nullable(),
  status: z.enum(['playing', 'won', 'lost']),
  endReason: z.string().nullable(),
  events: z.array(event),
});
