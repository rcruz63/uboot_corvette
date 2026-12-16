import { logEvent, rollDice, type Dice } from '../../../engine';
import { formatHexId, hexNeighbor, type Hex } from '../../../engine/hex';
import type { GameState, Heinkel } from '../state.types';
import { RULES } from '../ruleRefs';
import { isOnBoard } from '../core/isOnBoard';
import { removeHeinkel } from '../core/removeHeinkel';

function lastOnBoard(state: GameState, plane: Heinkel, steps: number): Hex | null {
  let hex = plane.hex;
  for (let i = 0; i < steps; i += 1) {
    hex = hexNeighbor(hex, plane.facing);
    if (!isOnBoard(state, hex)) return null;
  }
  return hex;
}

/**
 * Avanza d3 hexes (d6: 1-2 = 1, 3-4 = 2, 5-6 = 3) por donde mira, sobre cualquier terreno. Si
 * sale del mapa al moverse, se retira (p. 23).
 */
export function flyHeinkel(state: GameState, dice: Dice, plane: Heinkel): GameState {
  const roll = rollDice(state, dice, 1, 6, `${plane.id} movement (d3)`);
  const steps = Math.ceil((roll.values[0] as number) / 2);
  const hex = lastOnBoard(roll.state, plane, steps);
  if (!hex) {
    const gone = logEvent(
      roll.state,
      RULES.heinkel,
      `${plane.id} flies ${steps} and leaves the map`,
      roll.record,
    );
    return removeHeinkel(gone, plane.id);
  }
  const moved = {
    ...roll.state,
    planes: roll.state.planes.map((p) => (p.id === plane.id ? { ...p, hex } : p)),
  };
  return logEvent(
    moved,
    RULES.heinkel,
    `${plane.id} flies ${steps} to ${formatHexId(hex)}`,
    roll.record,
  );
}
