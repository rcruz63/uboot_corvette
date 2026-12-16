import { logEvent, pickAtRandom, type Dice } from '../../../engine';
import { hexEquals, relativeBearing, turnDirection } from '../../../engine/hex';
import type { GameState, Heinkel } from '../state.types';
import { RULES } from '../ruleRefs';

function updatePlane(state: GameState, plane: Heinkel): GameState {
  return { ...state, planes: state.planes.map((p) => (p.id === plane.id ? plane : p)) };
}

function turnTo(state: GameState, plane: Heinkel, side: 'left' | 'right'): GameState {
  const turned = { ...plane, facing: turnDirection(plane.facing, side) };
  return logEvent(updatePlane(state, turned), RULES.heinkel, `${plane.id} turns ${side}`);
}

/**
 * Giro del Heinkel (p. 23): una arista hacia la corbeta, por el lado de menor ángulo. No gira si
 * mira directo a ella o está en su hex; si mira justo al contrario, gira al azar (vídeo 57:11).
 */
export function turnHeinkel(state: GameState, dice: Dice, plane: Heinkel): GameState {
  const target = state.corvette.hex;
  if (hexEquals(plane.hex, target)) return state;
  const bearing = relativeBearing(plane.hex, target, plane.facing);
  if (bearing === 0) return state;
  if (Math.abs(bearing) < 180)
    return turnTo(state, plane, bearing > 0 ? 'right' : 'left');
  const pick = pickAtRandom(
    state,
    dice,
    ['left', 'right'] as const,
    `${plane.id} random turn`,
    RULES.randomChoice,
  );
  return turnTo(pick.state, plane, pick.choice);
}
