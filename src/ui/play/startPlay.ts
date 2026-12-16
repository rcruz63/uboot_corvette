import type { GameSession } from '../game/GameSession.types';
import type { DiceSetup } from './DiceSetup.types';
import type { PlayState } from './PlayState.types';
import { resumePending } from './resumePending';

/** Abre una partida (nueva o cargada) y juega lo automático hasta que decida el jugador. */
export function startPlay(session: GameSession, dice: DiceSetup): PlayState {
  const state: PlayState = {
    session,
    dice,
    request: null,
    pending: { kind: 'advance' },
    message: null,
  };
  return resumePending(state);
}
