import type { Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { flyHeinkel } from './flyHeinkel';
import { heinkelAttack } from './heinkelAttack';
import { turnHeinkel } from './turnHeinkel';

function actPlane(state: GameState, dice: Dice, planeId: string): GameState {
  const first = state.planes.find((p) => p.id === planeId);
  if (!first || state.status !== 'playing') return state;
  const flown = flyHeinkel(state, dice, first);
  const moved = flown.planes.find((p) => p.id === planeId);
  if (!moved) return flown;
  const turned = turnHeinkel(flown, dice, moved);
  const ready = turned.planes.find((p) => p.id === planeId);
  return ready ? heinkelAttack(turned, dice, ready) : turned;
}

/**
 * Fase 5, Heinkel (p. 23): cada avión avanza d3, gira una arista hacia la corbeta y ataca.
 * DUDA-MOTOR-C 11: el orden entre aviones es libre en el libro; se usa el de aparición.
 */
export function heinkelPhase(state: GameState, dice: Dice): GameState {
  const ids = state.planes.map((p) => p.id);
  return ids.reduce((current, id) => actPlane(current, dice, id), state);
}
