import type { Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { logEvent } from '../core/logEvent';
import { rollDice } from '../core/rollDice';
import { runEscortStep } from './runEscortStep';

function runStepsOfDie(
  state: GameState,
  dice: Dice,
  shipId: string,
  face: number,
): GameState {
  const key = String(face) as '1' | '2' | '3' | '4' | '5' | '6';
  const steps = state.data.tables.escortSteps[key];
  return steps.reduce(
    (current, step) =>
      current.status === 'playing' ? runEscortStep(current, dice, shipId, step) : current,
    state,
  );
}

/**
 * Activa un escolta (p. 15): destructor 3 + DL dados, corbeta 2 + DL; dañado, 3 o 2 fijos.
 * Se ordenan de menor a mayor y se resuelve cada dado, también los repetidos.
 */
export function activateEscort(state: GameState, dice: Dice, shipId: string): GameState {
  const ship = state.ships.find((s) => s.id === shipId);
  if (!ship) return state;
  const base = ship.kind === 'destroyer' ? 3 : 2;
  const count = ship.damaged ? base : base + state.detection;
  const roll = rollDice(state, dice, count, 6, `${ship.id} escort dice`);
  const sorted = [...roll.values].sort((a, b) => a - b);
  const header = logEvent(
    roll.state,
    RULES.escorts,
    `${ship.id} acts with dice ${sorted.join(', ')}`,
    roll.record,
  );
  let current = header;
  for (const face of sorted) {
    if (current.status !== 'playing') return current;
    current = logEvent(
      runStepsOfDie(current, dice, shipId, face),
      RULES.escorts,
      `${ship.id}: die ${face} resolved`,
    );
  }
  return current;
}
