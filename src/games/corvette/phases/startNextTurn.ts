import { logEvent } from '../../../engine';
import { hexEquals, parseHexId } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';

/** Misión 4 (p. 32): hay que terminar un turno en la X roja para recoger a la tripulación. */
function checkRescue(state: GameState): GameState {
  const { objective } = state.data.mission;
  const target = objective.targetHex;
  if (objective.kind !== 'rescue' || state.rescued || target === null) return state;
  if (!hexEquals(state.corvette.hex, parseHexId(target))) return state;
  return logEvent(
    { ...state, rescued: true },
    RULES.events,
    'The crew is picked up on the red X',
  );
}

/** Tras la fase 6 el turno vuelve a la fase 1 (p. 9): no hay límite de turnos. */
export function startNextTurn(state: GameState): GameState {
  if (state.status !== 'playing') return state;
  const rescued = checkRescue(state);
  return {
    ...rescued,
    turn: rescued.turn + 1,
    phase: 'detection',
    ap: null,
    smokeUsed: false,
    detectionQueue: null,
  };
}
