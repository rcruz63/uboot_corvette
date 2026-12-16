import { parseHexId } from '../../engine/hex';
import type { GameData, MissionData } from './data/data.types';
import type { GameState, Ship, Submarine } from './state.types';
import { RULES } from './ruleRefs';
import { logEvent } from './core/logEvent';

// DUDA-MOTOR 9: la orientación inicial de escoltas sale de los datos de la misión (letra en la base del hex).
function initialShip(entry: MissionData['ships'][number]): Ship {
  return {
    id: entry.id,
    kind: entry.kind,
    hex: parseHexId(entry.hex),
    facing: entry.facing,
    damaged: false,
    route: entry.route.map(parseHexId),
    routeIndex: 0,
  };
}

function initialSubmarine(mission: MissionData): Submarine {
  return {
    hex: parseHexId(mission.uboat.hex),
    facing: 1,
    depth: mission.uboat.depth ?? 'surface',
    hull: 0,
    // Los 5 tubos cargados y toda la tripulación viva y sin daños (p. 8).
    tubes: ['loaded', 'loaded', 'loaded', 'loaded', 'loaded'],
    engineDamaged: false,
    flakDamaged: false,
    deckGunDamaged: false,
    crew: {
      captain: true,
      sonar: true,
      engineer: true,
      weapons: true,
      lookout: true,
      medic: true,
    },
  };
}

/**
 * Partida nueva (p. 8): barcos en sus hexes, U-Boat en U con DL de la misión. Queda en la fase
 * `setup`: el jugador elige orientación y profundidad (si la misión no las fija).
 */
export function createGame(data: GameData, seed: number): GameState {
  const { mission } = data;
  const base: GameState = {
    data,
    seed,
    rollCount: 0,
    turn: 1,
    phase: 'setup',
    sub: initialSubmarine(mission),
    ships: mission.ships.map(initialShip),
    planes: [],
    nextPlaneNumber: 1,
    detection: mission.uboat.detection as 0 | 1 | 2 | 3,
    ap: null,
    forcedDivePenalty: false,
    depthChanged: false,
    targetReached: false,
    escortQueue: null,
    pending: null,
    status: 'playing',
    endReason: null,
    events: [],
  };
  return logEvent(base, RULES.setup, `Mission ${mission.id}: ${mission.title}`);
}
