import { z } from 'zod';
import { directionSchema } from './missionSchema';

// Esquema de la partida guardada (sin `data`: los datos de pago no se guardan con la partida).
const hex = z.object({ q: z.number().int(), r: z.number().int() });
const dl = z.union([z.literal(1), z.literal(2), z.literal(3)]);

const corvette = z.object({
  hex,
  facing: directionSchema,
  hull: z.number().int().min(0).max(3),
  engineDamaged: z.boolean(),
  gunDamaged: z.boolean(),
  aaDamaged: z.tuple([z.boolean(), z.boolean()]),
  crew: z.object({
    captain: z.boolean(),
    sonar: z.boolean(),
    aaGunner: z.boolean(),
    gunGunner: z.boolean(),
    engineer: z.boolean(),
    chargeChief: z.boolean(),
  }),
});

const merchant = z.object({
  id: z.string(),
  hex,
  facing: directionSchema,
  hp: z.number().int().min(1).max(3),
  route: z.array(hex),
  routeIndex: z.number().int().min(0),
  exitFacing: directionSchema,
});

const uboat = z.object({
  id: z.string(),
  hex,
  dl,
  damaged: z.boolean(),
  surfaced: z.boolean(),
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
    'detection',
    'merchants',
    'corvette',
    'uboats',
    'heinkel',
    'events',
    'ended',
  ]),
  corvette,
  merchants: z.array(merchant),
  escaped: z.number().int().min(0),
  uboats: z.array(uboat),
  nextUboatNumber: z.number().int(),
  dl0: z.number().int().min(0),
  planes: z.array(z.object({ id: z.string(), hex, facing: directionSchema })),
  nextPlaneNumber: z.number().int(),
  smoke: hex.nullable(),
  ap: z.number().int().min(0).nullable(),
  smokeUsed: z.boolean(),
  rescued: z.boolean(),
  detectionQueue: z.array(z.number().int()).nullable(),
  pending: z
    .object({ kind: z.literal('detect'), candidates: z.array(z.string()) })
    .nullable(),
  status: z.enum(['playing', 'won', 'lost']),
  endReason: z.string().nullable(),
  events: z.array(event),
});
