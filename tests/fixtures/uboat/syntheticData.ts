import { parseMissions } from '../../../src/games/uboat/data/parseMissions';
import { parseTables } from '../../../src/games/uboat/data/parseTables';
import type { GameData } from '../../../src/games/uboat/data/data.types';

// Datos SINTÉTICOS e inventados para probar la lógica sin contenido de pago: los números de las
// tablas no son los del libro. Las pruebas con los datos reales viven en tests/real/.
const tablesJson = {
  shipDamage: {
    merchant: [
      { from: 1, to: 2, result: 'none' },
      { from: 3, to: 4, result: 'damage' },
      { from: 5, to: 6, result: 'sunk' },
    ],
    corvette: [
      { from: 1, to: 3, result: 'none' },
      { from: 4, to: 5, result: 'damage' },
      { from: 6, to: 6, result: 'sunk' },
    ],
    destroyer: [
      { from: 1, to: 4, result: 'none' },
      { from: 5, to: 5, result: 'damage' },
      { from: 6, to: 6, result: 'sunk' },
    ],
  },
  torpedoHit: {
    side: [
      { from: 1, to: 3, result: 2 },
      { from: 4, to: 6, result: 3 },
      { from: 7, to: 9, result: 5 },
    ],
    endOn: [
      { from: 1, to: 3, result: 3 },
      { from: 4, to: 6, result: 4 },
      { from: 7, to: 9, result: 6 },
    ],
  },
  deckGun: { closeNeeds: 6, farNeeds: 7 },
  detectionNeeds: { surface: 2, periscope: 3, medium: 4, deep: 6 },
  escortSteps: {
    '1': [{ do: 'FIRE_OR_DEPTH_CHARGE', minDL: 1 }],
    '2': [{ do: 'MOVE' }],
    '3': [{ do: 'MOVE' }, { do: 'TURN' }],
    '4': [{ do: 'TURN_IF_BLOCKED' }],
    '5': [{ do: 'FIRE', minDL: 1 }],
    '6': [{ do: 'DEPTH_CHARGE', minDL: 1 }],
  },
  uboatDamage: {
    main: [
      { from: 1, to: 2, result: 'critical' },
      { from: 3, to: 3, result: 'hull' },
      { from: 4, to: 5, result: 'general' },
      { from: 6, to: 6, result: 'crew' },
    ],
    critical: [
      { from: 1, to: 1, result: 'destroyed' },
      { from: 2, to: 3, result: 'hull2' },
      { from: 4, to: 4, result: 'tubes3' },
      { from: 5, to: 6, result: 'double' },
    ],
    general: [
      { from: 1, to: 2, result: 'hull1' },
      { from: 3, to: 3, result: 'flak' },
      { from: 4, to: 4, result: 'tubes2' },
      { from: 5, to: 5, result: 'engine' },
      { from: 6, to: 6, result: 'deckGun' },
    ],
    crew: [
      { from: 1, to: 1, result: 'captain' },
      { from: 2, to: 2, result: 'sonar' },
      { from: 3, to: 3, result: 'engineer' },
      { from: 4, to: 4, result: 'weapons' },
      { from: 5, to: 5, result: 'lookout' },
      { from: 6, to: 6, result: 'medic' },
    ],
    medicSaves: 6,
  },
  b24: {
    flakNeeds: 9,
    flakNeedsWithLookout: 8,
    attack: [
      { from: 1, to: 3, result: 'hull2' },
      { from: 4, to: 4, result: 'damageTable' },
      { from: 5, to: 6, result: 'miss' },
    ],
  },
};

const missionJson = [
  {
    id: 99,
    title: 'Synthetic test mission',
    board: { cols: 9, rows: 10 },
    land: ['H3'],
    shallow: ['A1'],
    anchor: 'F7',
    uboat: { hex: 'E5', depth: null, detection: 0 },
    uboatExit: 'E1',
    targetHex: null,
    ships: [
      { id: 'M1', kind: 'merchant', hex: 'E3', facing: 2, route: ['E3', 'F3', 'G3'] },
      { id: 'C1', kind: 'corvette', hex: 'A10', facing: 1, route: [] },
      { id: 'D1', kind: 'destroyer', hex: 'I10', facing: 1, route: [] },
    ],
    sinkKinds: ['destroyer'],
    hasB24: true,
    loseAtDetection: null,
    events: [
      { from: 2, to: 5, result: 'b24' },
      { from: 6, to: 12, result: 'silence' },
    ],
    doubts: [],
  },
];

export function syntheticData(): GameData {
  const mission = parseMissions(missionJson)[0];
  if (!mission) throw new Error('fixture without mission');
  return { tables: parseTables(tablesJson), mission };
}
