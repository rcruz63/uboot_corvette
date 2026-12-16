// Id de regla del motor (ruleRefs.ts) -> sección del panel: [archivo, prefijo del título].
// Si una regla no encaja con ninguna sección, se anota en DEVLOG.md en vez de inventar el enlace.
export type RuleLinkTable = Readonly<Record<string, readonly [string, string]>>;

const PHASE1 = ['uboat', '4.'] as const;
const ESCORTS = ['uboat', '7.'] as const;

export const UBOAT_RULE_LINKS: RuleLinkTable = {
  'uboat.setup': ['uboat', '3.'],
  'uboat.phase1.step0-depth-dl': PHASE1,
  'uboat.phase1.action-points': PHASE1,
  'uboat.phase1.move': PHASE1,
  'uboat.phase1.turn': PHASE1,
  'uboat.phase1.change-depth': PHASE1,
  'uboat.phase1.repair': PHASE1,
  'uboat.phase1.deck-gun': PHASE1,
  'uboat.phase1.load-torpedoes': PHASE1,
  'uboat.phase1.fire-torpedoes': PHASE1,
  'uboat.phase1.torpedo-detection': PHASE1,
  'uboat.table.ship-damage': ['tablas-uboat', '1.'],
  'uboat.phase2.merchants': ['uboat', '5.'],
  'uboat.phase3.detection': ['uboat', '6.'],
  'uboat.phase4.escorts': ESCORTS,
  'uboat.phase4.escort-turn': ESCORTS,
  'uboat.phase4.depth-charge': ESCORTS,
  'uboat.phase4.escort-fire': ESCORTS,
  'uboat.forced-dive': ['uboat', '10.'],
  'uboat.hull-damage': ['uboat', '10.'],
  'uboat.table.uboat-damage': ['tablas-uboat', '6.'],
  'uboat.phase5.b24': ['uboat', '8.'],
  'uboat.phase6.events': ['uboat', '9.'],
  'uboat.random-choice': ESCORTS,
  'uboat.end.victory': ['uboat', '11.'],
  'uboat.end.defeat': ['uboat', '11.'],
};
