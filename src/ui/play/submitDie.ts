import { DiceValueError, enqueueManualValue } from '../../engine';
import { t } from '../i18n/t';
import type { PlayState } from './PlayState.types';
import { resumePending } from './resumePending';

/** El jugador teclea el dado pedido. Se valida contra las caras y se repite la operación. */
export function submitDie(state: PlayState, value: number): PlayState {
  const { request } = state;
  if (!request) return state;
  try {
    const queue = enqueueManualValue(state.dice.queue, value, request.sides);
    return resumePending({ ...state, message: null, dice: { ...state.dice, queue } });
  } catch (error) {
    if (!(error instanceof DiceValueError)) throw error;
    return { ...state, message: t('dice.invalid', { sides: request.sides }) };
  }
}
