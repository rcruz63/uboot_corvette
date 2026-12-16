import type { Action } from '../../../games/corvette';
import { DIRECTION_NAMES } from '../../i18n/dirs';
import { tDyn } from '../../i18n/tDyn';
import type { ActionText } from '../uboat/describeUboatAction';

function group(label: string, name: string): ActionText {
  return { label, group: name };
}

/** Texto y grupo de cada acción de la corbeta; el texto sale del catálogo, nunca del motor. */
export function describeCorvetteAction(action: Action): ActionText {
  switch (action.type) {
    case 'SETUP':
      return group(
        tDyn('corvette.action.SETUP', { dir: DIRECTION_NAMES[action.facing] }),
        'setup',
      );
    case 'MOVE':
      return group(tDyn(`corvette.action.MOVE.${action.turn}`), 'move');
    case 'TURN':
      return group(
        tDyn('corvette.action.TURN', { side: tDyn(`corvette.side.${action.side}`) }),
        'move',
      );
    case 'DEPTH_CHARGE':
      return group(tDyn('corvette.action.DEPTH_CHARGE'), 'fire');
    case 'FIRE_GUN':
      return group(tDyn('corvette.action.FIRE_GUN', { target: action.targetId }), 'fire');
    case 'DETECTION':
      return group(
        tDyn('corvette.action.DETECTION', {
          level: action.level,
          target: action.targetId ? ` → ${action.targetId}` : '',
        }),
        'detect',
      );
    case 'REPAIR':
      return group(
        tDyn('corvette.action.REPAIR', {
          target: tDyn(`corvette.damage.${action.target}`),
        }),
        'maintenance',
      );
    case 'FIRE_AA':
      return group(tDyn('corvette.action.FIRE_AA', { target: action.targetId }), 'fire');
    case 'DEPLOY_SMOKE':
      return group(
        tDyn('corvette.action.DEPLOY_SMOKE', { hex: action.hex }),
        'maintenance',
      );
    case 'CHOOSE_UBOAT':
      return group(
        tDyn('corvette.action.CHOOSE_UBOAT', { target: action.targetId }),
        'choose',
      );
    case 'END_PHASE':
      return group(tDyn('corvette.action.END_PHASE'), 'phase');
  }
}
