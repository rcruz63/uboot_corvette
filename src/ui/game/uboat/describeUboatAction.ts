import type { Action } from '../../../games/uboat';
import { DIRECTION_NAMES } from '../../i18n/dirs';
import { tDyn } from '../../i18n/tDyn';

export interface ActionText {
  readonly label: string;
  readonly group: string;
}

function repairTarget(action: Extract<Action, { type: 'REPAIR' }>): string {
  return tDyn(`uboat.repair.${action.target}`, { tubes: action.tubes.join(', ') });
}

/** Texto y grupo de cada acción del jugador. El texto sale del catálogo, nunca del motor. */
export function describeUboatAction(action: Action): ActionText {
  const tubes = 'tubes' in action ? action.tubes.join(', ') : '';
  switch (action.type) {
    case 'SETUP':
      return {
        group: 'setup',
        label: tDyn('uboat.action.SETUP', {
          dir: DIRECTION_NAMES[action.facing],
          depth: tDyn(`uboat.depth.${action.depth}`).toLowerCase(),
        }),
      };
    case 'MOVE':
      return { group: 'move', label: tDyn('uboat.action.MOVE') };
    case 'TURN':
      return { group: 'move', label: tDyn(`uboat.action.TURN.${action.side}`) };
    case 'CHANGE_DEPTH':
      return { group: 'move', label: tDyn(`uboat.action.CHANGE_DEPTH.${action.way}`) };
    case 'REPAIR':
      return {
        group: 'maintenance',
        label: tDyn('uboat.action.REPAIR', { target: repairTarget(action) }),
      };
    case 'FIRE_DECK_GUN':
      return {
        group: 'fire',
        label: tDyn('uboat.action.FIRE_DECK_GUN', { target: action.targetId }),
      };
    case 'LOAD_TORPS':
      return { group: 'maintenance', label: tDyn('uboat.action.LOAD_TORPS', { tubes }) };
    case 'FIRE_TORPS':
      return {
        group: 'fire',
        label: tDyn(`uboat.action.FIRE_TORPS.${action.end}`, { tubes }),
      };
    case 'CHOOSE_ESCORT':
      return {
        group: 'choose',
        label: tDyn('uboat.action.CHOOSE_ESCORT', { ship: action.shipId }),
      };
    case 'END_PHASE':
      return { group: 'phase', label: tDyn('uboat.action.END_PHASE') };
  }
}
