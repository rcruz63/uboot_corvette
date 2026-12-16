import { restoreState, type GameData } from '../../../games/uboat';
import type { GameSession } from '../GameSession.types';
import { wrapUboatState } from './wrapUboatState';

/** Reanuda una partida guardada; `restoreState` valida el JSON con zod. */
export function restoreUboatSession(json: string, data: GameData): GameSession {
  return wrapUboatState(restoreState(json, data));
}
