import { logEvent } from '../../engine';
import { parseHexId } from '../../engine/hex';
import type { GameData, MissionData } from './data/data.types';
import type { GameState, Merchant, UBoat } from './state.types';
import { RULES } from './ruleRefs';

function initialMerchant(entry: MissionData['merchants'][number]): Merchant {
  return {
    id: entry.id,
    hex: parseHexId(entry.hex),
    facing: entry.facing,
    hp: 3,
    route: entry.route.map(parseHexId),
    routeIndex: 0,
    exitFacing: entry.exitFacing,
  };
}

function initialUboat(entry: MissionData['uboats'][number], index: number): UBoat {
  return {
    id: `U${index + 1}`,
    hex: parseHexId(entry.hex),
    dl: entry.dl,
    damaged: false,
    surfaced: false,
  };
}

/**
 * Partida nueva (p. 8): mercantes y corbeta en sus hexes, U-Boats DL1-3 en los suyos y el track
 * DL0 de la misión. Queda en la fase `setup`: el jugador elige la orientación de la corbeta.
 */
export function createGame(data: GameData, seed: number): GameState {
  const { mission } = data;
  const base: GameState = {
    data,
    seed,
    rollCount: 0,
    turn: 1,
    phase: 'setup',
    corvette: {
      hex: parseHexId(mission.corvette),
      facing: 1,
      hull: 0,
      engineDamaged: false,
      gunDamaged: false,
      aaDamaged: [false, false],
      // Tripulación completa y sin daños (p. 8).
      crew: {
        captain: true,
        sonar: true,
        aaGunner: true,
        gunGunner: true,
        engineer: true,
        chargeChief: true,
      },
    },
    merchants: mission.merchants.map(initialMerchant),
    escaped: 0,
    uboats: mission.uboats.map(initialUboat),
    nextUboatNumber: mission.uboats.length + 1,
    dl0: mission.dl0,
    planes: mission.heinkel.map((h, i) => ({
      id: `H${i + 1}`,
      hex: parseHexId(h.hex),
      facing: h.facing,
    })),
    nextPlaneNumber: mission.heinkel.length + 1,
    smoke: null,
    ap: null,
    smokeUsed: false,
    rescued: false,
    detectionQueue: null,
    pending: null,
    status: 'playing',
    endReason: null,
    events: [],
  };
  return logEvent(base, RULES.setup, `Mission ${mission.id}: ${mission.title}`);
}
