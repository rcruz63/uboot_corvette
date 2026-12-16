import type { RuleLinkTable } from './ruleLinks.uboat';

const PLAYER = ['corvette', '6.'] as const;
const UBOATS = ['corvette', '7.'] as const;

export const CORVETTE_RULE_LINKS: RuleLinkTable = {
  'corvette.setup': ['corvette', '3.'],
  'corvette.phase1.detection': ['corvette', '4.'],
  'corvette.compass': ['corvette', '2.'],
  'corvette.phase2.merchants': ['corvette', '5.'],
  'corvette.phase3.action-points': PLAYER,
  'corvette.phase3.move': PLAYER,
  'corvette.phase3.turn': PLAYER,
  'corvette.ram': PLAYER,
  'corvette.phase3.depth-charge': PLAYER,
  'corvette.phase3.gun-4in': PLAYER,
  'corvette.phase3.detection-action': PLAYER,
  'corvette.phase3.repair': PLAYER,
  'corvette.phase3.aa': PLAYER,
  'corvette.phase3.smoke': PLAYER,
  'corvette.table.ship-damage': ['tablas-corvette', '3.'],
  'corvette.table.crew-kia': ['corvette', '10.'],
  'corvette.phase4.uboats': UBOATS,
  'corvette.phase4.dl3': UBOATS,
  'corvette.phase4.dl1-2': UBOATS,
  'corvette.phase4.torpedoes': UBOATS,
  'corvette.phase4.dl0': UBOATS,
  'corvette.phase5.heinkel': ['corvette', '8.'],
  'corvette.phase6.events': ['corvette', '9.'],
  'corvette.random-choice': UBOATS,
  'corvette.end.victory': ['corvette', '11.'],
  'corvette.end.defeat': ['corvette', '11.'],
};
