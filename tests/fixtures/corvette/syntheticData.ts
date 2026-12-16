import { parseMissions } from '../../../src/games/corvette/data/parseMissions';
import { parseTables } from '../../../src/games/corvette/data/parseTables';
import type { GameData } from '../../../src/games/corvette/data/data.types';

// Datos SINTÉTICOS e inventados para probar la lógica sin contenido de pago: los números de las
// tablas no son los del libro. Las pruebas con los datos reales viven en tests/real/.
const rows = <T>(spec: readonly [number, number, T][]) =>
  spec.map(([from, to, result]) => ({ from, to, result }));

const tablesJson = {
  costs: {
    move: 1,
    turn: 1,
    depthCharge: 2,
    gun: 2,
    detection: 1,
    repair: 3,
    repairNoEngineer: 5,
    aa: 1,
    smoke: 2,
  },
  detection: { toDL3: 3, toDL2: 4, spawn: 5 },
  merchantMove: { '1': 4, '2': 3 },
  shipDamage: {
    merchant: rows([
      [2, 6, 'minor'],
      [7, 12, 'damage'],
    ]),
    corvette: rows([
      [2, 2, 'sunk'],
      [3, 3, 'hull2'],
      [4, 4, 'hull1Crew'],
      [5, 5, 'hull1Aa'],
      [6, 6, 'engine'],
      [7, 7, 'crew2'],
      [8, 8, 'aa'],
      [9, 9, 'gun'],
      [10, 10, 'crew'],
      [11, 12, 'gun'],
    ]),
  },
  crewRoll: rows([
    [1, 1, 'captain'],
    [2, 2, 'sonar'],
    [3, 3, 'aaGunner'],
    [4, 4, 'gunGunner'],
    [5, 5, 'engineer'],
    [6, 6, 'chargeChief'],
  ]),
  torpedoHit: {
    side: rows([
      [1, 3, 3],
      [4, 9, 5],
    ]),
    endOn: rows([
      [1, 3, 4],
      [4, 9, 6],
    ]),
  },
  needs: { depthCharge: { '1': 5, '2': 4, '3': 3 }, gun: 3, aa: 5, uboatGun: 4 },
  dl3: rows([
    [1, 1, 'gunOrRepair'],
    [2, 2, 'move'],
    [3, 3, 'moveIfNoLine'],
    [4, 4, 'moveOrSurface'],
    [5, 6, 'torpedo'],
  ]),
  dl12: rows([
    [1, 3, 'chase'],
    [4, 4, 'surface'],
    [5, 6, 'torpedo'],
  ]),
  dl0: rows([
    [1, 3, 'none'],
    [4, 5, 'corvette'],
    [6, 6, 'merchant'],
  ]),
  dl0Hits: rows([
    [1, 3, 1],
    [4, 6, 2],
  ]),
};

const columns = Object.fromEntries('ABCDEFGH'.split('').map((c) => [c, [1, 10]]));

const missionJson = {
  id: 1,
  title: 'Synthetic test mission',
  page: 1,
  columns,
  land: ['B3'],
  corvette: 'D5',
  merchants: [
    {
      id: 'M1',
      hex: 'D2',
      facing: 4,
      route: ['D2', 'D3', 'D4'],
      exitFacing: 4,
    },
  ],
  uboats: [{ hex: 'D8', dl: 2 }],
  dl0: 2,
  maxUboats: 3,
  heinkel: [],
  objective: { kind: 'escort', targetHex: null },
  events: rows([
    [2, 3, 'heinkel'],
    [4, 4, 'favourable'],
    [5, 5, 'escape2'],
    [6, 6, 'escape1'],
    [7, 7, 'escape3'],
    [8, 9, 'none'],
    [10, 11, 'reinforce'],
    [12, 12, 'clearSkies'],
  ]),
  doubts: [],
};

/** Misión inventada con tablas inventadas, válida para el esquema real. */
export function syntheticData(): GameData {
  const [mission] = parseMissions([missionJson]);
  if (!mission) throw new Error('sin misión sintética');
  return { tables: parseTables(tablesJson), mission };
}

/** Misión sintética con partes cambiadas (objetivo, U-Boats...) para casos concretos. */
export function syntheticWith(patch: Record<string, unknown>): GameData {
  const [mission] = parseMissions([{ ...missionJson, ...patch }]);
  if (!mission) throw new Error('sin misión sintética');
  return { tables: parseTables(tablesJson), mission };
}
