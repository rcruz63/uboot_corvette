import type { RuleRef } from '../../engine';

// Ids estables de reglas y tablas con su página impresa del libro (p. N de corvette.es.md).
// El panel de reglas de la UI se indexa por estos ids.
export const RULES = {
  setup: { id: 'corvette.setup', page: 8 },
  detection: { id: 'corvette.phase1.detection', page: 9 },
  compass: { id: 'corvette.compass', page: 9 },
  merchants: { id: 'corvette.phase2.merchants', page: 11 },
  actionPoints: { id: 'corvette.phase3.action-points', page: 11 },
  move: { id: 'corvette.phase3.move', page: 12 },
  turn: { id: 'corvette.phase3.turn', page: 12 },
  ram: { id: 'corvette.ram', page: 12 },
  depthCharge: { id: 'corvette.phase3.depth-charge', page: 13 },
  gun: { id: 'corvette.phase3.gun-4in', page: 13 },
  detectionAction: { id: 'corvette.phase3.detection-action', page: 14 },
  repair: { id: 'corvette.phase3.repair', page: 14 },
  aa: { id: 'corvette.phase3.aa', page: 14 },
  smoke: { id: 'corvette.phase3.smoke', page: 14 },
  shipDamage: { id: 'corvette.table.ship-damage', page: 16 },
  crewKia: { id: 'corvette.table.crew-kia', page: 16 },
  uboats: { id: 'corvette.phase4.uboats', page: 17 },
  uboatDl3: { id: 'corvette.phase4.dl3', page: 17 },
  uboatDl12: { id: 'corvette.phase4.dl1-2', page: 19 },
  torpedoes: { id: 'corvette.phase4.torpedoes', page: 18 },
  uboatDl0: { id: 'corvette.phase4.dl0', page: 20 },
  heinkel: { id: 'corvette.phase5.heinkel', page: 23 },
  events: { id: 'corvette.phase6.events', page: 24 },
  randomChoice: { id: 'corvette.random-choice', page: 17 },
  victory: { id: 'corvette.end.victory', page: 6 },
  defeat: { id: 'corvette.end.defeat', page: 6 },
} as const satisfies Record<string, RuleRef>;
