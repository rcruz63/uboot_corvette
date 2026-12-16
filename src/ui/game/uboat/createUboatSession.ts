import { createGame, type GameData } from '../../../games/uboat';
import type { GameSession } from '../GameSession.types';
import { wrapUboatState } from './wrapUboatState';

/** Partida nueva de Lone U-Boat. */
export function createUboatSession(data: GameData, seed: number): GameSession {
  return wrapUboatState(createGame(data, seed));
}
