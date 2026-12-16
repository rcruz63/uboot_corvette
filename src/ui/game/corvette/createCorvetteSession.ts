import { createGame, type GameData } from '../../../games/corvette';
import type { GameSession } from '../GameSession.types';
import { wrapCorvetteState } from './wrapCorvetteState';

/** Partida nueva de Lone Corvette. */
export function createCorvetteSession(data: GameData, seed: number): GameSession {
  return wrapCorvetteState(createGame(data, seed));
}
