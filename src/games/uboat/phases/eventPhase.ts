import { lookupRange, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { addHullDamage } from '../core/addHullDamage';
import { logEvent } from '../core/logEvent';
import { rollDice } from '../core/rollDice';
import { setDetection } from '../core/setDetection';
import { detectionPhase } from './detectionPhase';
import { placeBomber } from './placeBomber';

type EventResult = 'b24' | 'detection' | 'radio' | 'pressure' | 'silence';

function applyEvent(state: GameState, dice: Dice, event: EventResult): GameState {
  const { sub } = state;
  const surfaced = sub.depth === 'surface' || sub.depth === 'periscope';
  switch (event) {
    case 'b24':
      return placeBomber(state, dice);
    case 'detection':
      return detectionPhase(state, dice);
    case 'radio':
      if (!surfaced || state.detection !== 0) return state;
      return setDetection(state, 1, RULES.events, 'Intercepted radio');
    case 'pressure':
      return sub.depth === 'deep' ? addHullDamage(state, 1) : state;
    case 'silence':
      if (sub.depth === 'surface' || sub.engineDamaged) return state;
      return setDetection(state, state.detection - 1, RULES.events, 'Running silent');
  }
}

/**
 * Fase 6, Sucesos (p. 22-23): 2d6 en la tabla de la misión. Si el suceso no se puede aplicar,
 * no pasa nada y no se repite. Hull Pressure: en Profundo, +1 casco y sube a lo permitido.
 */
export function eventPhase(state: GameState, dice: Dice): GameState {
  const roll = rollDice(state, dice, 2, 6, 'End-of-turn event');
  const total = roll.values.reduce((a, b) => a + b, 0);
  const event = lookupRange(roll.state.data.mission.events, total);
  const logged = logEvent(
    roll.state,
    RULES.events,
    `Event roll ${total}: ${event}`,
    roll.record,
  );
  return applyEvent(logged, dice, event);
}
