import { restoreState, type GameData } from '../../../games/corvette';
import type { GameSession } from '../GameSession.types';
import { wrapCorvetteState } from './wrapCorvetteState';

/** Reanuda una partida guardada de Corvette; el motor valida el JSON con zod. */
export function restoreCorvetteSession(json: string, data: GameData): GameSession {
  return wrapCorvetteState(restoreState(json, data));
}
