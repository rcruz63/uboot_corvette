import type { RuleRef } from '../../engine';

// Ids estables de reglas y tablas con su página impresa del libro (p. N de uboat.es.md).
// El panel de reglas de la UI se indexa por estos ids.
export const RULES = {
  setup: { id: 'uboat.setup', page: 8 },
  depthStep0: { id: 'uboat.phase1.step0-depth-dl', page: 9 },
  actionPoints: { id: 'uboat.phase1.action-points', page: 9 },
  move: { id: 'uboat.phase1.move', page: 10 },
  turn: { id: 'uboat.phase1.turn', page: 10 },
  changeDepth: { id: 'uboat.phase1.change-depth', page: 10 },
  repair: { id: 'uboat.phase1.repair', page: 10 },
  deckGun: { id: 'uboat.phase1.deck-gun', page: 11 },
  loadTorps: { id: 'uboat.phase1.load-torpedoes', page: 11 },
  fireTorps: { id: 'uboat.phase1.fire-torpedoes', page: 12 },
  torpedoDetection: { id: 'uboat.phase1.torpedo-detection', page: 12 },
  shipDamage: { id: 'uboat.table.ship-damage', page: 11 },
  merchants: { id: 'uboat.phase2.merchants', page: 14 },
  detection: { id: 'uboat.phase3.detection', page: 14 },
  escorts: { id: 'uboat.phase4.escorts', page: 15 },
  escortTurn: { id: 'uboat.phase4.escort-turn', page: 17 },
  depthCharge: { id: 'uboat.phase4.depth-charge', page: 18 },
  escortFire: { id: 'uboat.phase4.escort-fire', page: 18 },
  forcedDive: { id: 'uboat.forced-dive', page: 16 },
  hullDamage: { id: 'uboat.hull-damage', page: 16 },
  uboatDamage: { id: 'uboat.table.uboat-damage', page: 18 },
  bombers: { id: 'uboat.phase5.b24', page: 22 },
  events: { id: 'uboat.phase6.events', page: 22 },
  randomChoice: { id: 'uboat.random-choice', page: 17 },
  victory: { id: 'uboat.end.victory', page: 6 },
  defeat: { id: 'uboat.end.defeat', page: 6 },
} as const satisfies Record<string, RuleRef>;
