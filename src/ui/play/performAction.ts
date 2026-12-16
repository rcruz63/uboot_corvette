import type { PlayState } from './PlayState.types';
import { resumePending } from './resumePending';

/** El jugador elige una de las acciones de `legalActions`. Se ignora si hay algo a medias. */
export function performAction(state: PlayState, key: string): PlayState {
  if (state.pending) return state;
  return resumePending({ ...state, message: null, pending: { kind: 'perform', key } });
}
