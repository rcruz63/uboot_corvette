import type { Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { bomberAttack } from './bomberAttack';
import { flyBomberForward } from './flyBomberForward';
import { turnBomber } from './turnBomber';

function actPlane(state: GameState, dice: Dice, planeId: string): GameState {
  const first = state.planes.find((p) => p.id === planeId);
  if (!first) return state;
  const flown = flyBomberForward(state, first);
  const moved = flown.planes.find((p) => p.id === planeId);
  if (!moved) return flown;
  const turned = turnBomber(flown, dice, moved);
  const ready = turned.planes.find((p) => p.id === planeId);
  return ready ? bomberAttack(turned, dice, ready) : turned;
}

/**
 * Fase 5, B24 (p. 22): cada avión mueve 2, gira (DL 2-3) y ataca. DUDA-MOTOR 5: el libro deja
 * elegir el orden al jugador; como no cambia el resultado, se usa el orden de aparición.
 */
export function bomberPhase(state: GameState, dice: Dice): GameState {
  return state.planes.reduce(
    (current, plane) =>
      current.status === 'playing' ? actPlane(current, dice, plane.id) : current,
    state,
  );
}
