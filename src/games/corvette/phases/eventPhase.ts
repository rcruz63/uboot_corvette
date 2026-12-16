import { logEvent, lookupRange, rollDice, type Dice } from '../../../engine';
import type { MissionEvent } from '../data/data.types';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { sumOf } from '../core/sumOf';
import { heinkelPhase } from '../heinkel/heinkelPhase';
import { escapeUboat } from './escapeUboat';
import { favourableSea } from './favourableSea';
import { placeHeinkel } from './placeHeinkel';

function reinforce(state: GameState): GameState {
  const total = state.uboats.length + state.dl0;
  if (total >= state.data.mission.maxUboats) {
    return logEvent(
      state,
      RULES.events,
      'Reinforcement: already at the maximum, no effect',
    );
  }
  return logEvent(
    { ...state, dl0: state.dl0 + 1 },
    RULES.events,
    'Reinforcement: DL0 track +1',
  );
}

function applyEvent(state: GameState, dice: Dice, event: MissionEvent): GameState {
  switch (event) {
    case 'heinkel':
      return placeHeinkel(state, dice);
    case 'favourable':
      return favourableSea(state, dice);
    case 'escape2':
      return escapeUboat(state, dice, 2);
    case 'escape1':
      return escapeUboat(state, dice, 1);
    case 'escape3':
      return escapeUboat(state, dice, 3);
    case 'reinforce':
      return reinforce(state);
    case 'clearSkies':
      return heinkelPhase(state, dice);
    case 'none':
      return state;
  }
}

/**
 * Fase 6, Sucesos (p. 24-25): se retira el humo y se tira 2d6 en la tabla de la misión. Si el
 * suceso no se puede aplicar, no pasa nada y no se repite.
 */
export function eventPhase(state: GameState, dice: Dice): GameState {
  const clear = state.smoke
    ? logEvent({ ...state, smoke: null }, RULES.events, 'Smoke is removed')
    : state;
  const roll = rollDice(clear, dice, 2, 6, 'End-of-turn event');
  const total = sumOf(roll.values);
  const event = lookupRange(roll.state.data.mission.events, total);
  const logged = logEvent(
    roll.state,
    RULES.events,
    `Event roll ${total}: ${event}`,
    roll.record,
  );
  return applyEvent(logged, dice, event);
}
