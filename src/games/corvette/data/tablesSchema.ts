import { z } from 'zod';

// Esquema de las tablas de tiradas de Lone Corvette (p. 9-23). Los valores NO están en el
// código: viven en content-src/data/corvette/tables.json (protegido) y se validan al cargar.

const rows = <T extends z.ZodType>(result: T) =>
  z.array(z.object({ from: z.number().int(), to: z.number().int(), result }));

const n = z.number().int();

export const tablesSchema = z.object({
  costs: z.object({
    move: n,
    turn: n,
    depthCharge: n,
    gun: n,
    detection: n,
    repair: n,
    repairNoEngineer: n,
    aa: n,
    smoke: n,
  }),
  detection: z.object({ toDL3: n, toDL2: n, spawn: n }),
  /** Dado mínimo para que un mercante dañado avance, por puntos de casco que le quedan. */
  merchantMove: z.object({ '1': n, '2': n }),
  shipDamage: z.object({
    merchant: rows(z.enum(['minor', 'damage'])),
    corvette: rows(
      z.enum([
        'sunk',
        'hull2',
        'hull1Crew',
        'hull1Aa',
        'engine',
        'crew2',
        'aa',
        'gun',
        'crew',
      ]),
    ),
  }),
  crewRoll: rows(
    z.enum(['captain', 'sonar', 'aaGunner', 'gunGunner', 'engineer', 'chargeChief']),
  ),
  torpedoHit: z.object({ side: rows(n), endOn: rows(n) }),
  needs: z.object({
    depthCharge: z.object({ '1': n, '2': n, '3': n }),
    gun: n,
    aa: n,
    uboatGun: n,
  }),
  dl3: rows(z.enum(['gunOrRepair', 'move', 'moveIfNoLine', 'moveOrSurface', 'torpedo'])),
  dl12: rows(z.enum(['chase', 'surface', 'torpedo'])),
  dl0: rows(z.enum(['none', 'corvette', 'merchant'])),
  dl0Hits: rows(n),
});
