import type { Dice } from '../../../engine';
import { hexDistance } from '../../../engine/hex';
import type { GameState, Ship } from '../state.types';
import { RULES } from '../ruleRefs';
import { canSee } from '../core/canSee';
import { logEvent } from '../core/logEvent';
import { rollDice } from '../core/rollDice';
import { setDetection } from '../core/setDetection';

function numberNeeded(state: GameState): number {
  const base = state.data.tables.detectionNeeds[state.sub.depth];
  const engine = state.sub.engineDamaged ? -1 : 0;
  const sonar = state.sub.crew.sonar ? 1 : 0;
  return base + engine + sonar;
}

function canDetect(state: GameState, ship: Ship): boolean {
  if (ship.kind === 'merchant') return false;
  if (hexDistance(ship.hex, state.sub.hex) > 3) return false;
  return canSee(state, ship.hex, state.sub.hex);
}

function detectWith(state: GameState, dice: Dice, ship: Ship): GameState {
  const needed = numberNeeded(state);
  const roll = rollDice(state, dice, 1, 6, `${ship.id} detection`);
  const ok = (roll.values[0] as number) >= needed;
  const text = `${ship.id} needs ${needed}+: ${ok ? 'detects' : 'fails'}`;
  const logged = logEvent(roll.state, RULES.detection, text, roll.record);
  return ok
    ? setDetection(logged, logged.detection + 1, RULES.detection, ship.id)
    : logged;
}

/**
 * Fase 3, Detección (p. 14-15): cada escolta con línea de visión y Rango 0-3 tira 1d6 y detecta
 * con el número base o más (motor dañado -1, Sonar vivo +1). Cada éxito = DL +1. Se salta con DL 3.
 * También la repite el suceso "Escort Detection" (p. 22).
 */
export function detectionPhase(state: GameState, dice: Dice): GameState {
  const escorts = state.ships.filter((ship) => canDetect(state, ship));
  return escorts.reduce(
    (current, ship) =>
      current.detection >= 3 || current.status !== 'playing'
        ? current
        : detectWith(current, dice, ship),
    state,
  );
}
