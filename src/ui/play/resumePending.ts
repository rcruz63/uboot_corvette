import type { PlayState } from './PlayState.types';
import { runWithDice } from './runWithDice';

function resumeAdvance(state: PlayState): PlayState {
  const out = runWithDice(state.dice, (dice) => state.session.advance(dice));
  if (out.kind === 'need') return { ...state, request: out.request };
  return { ...state, session: out.value, dice: out.dice, request: null, pending: null };
}

function resumePerform(state: PlayState, key: string): PlayState {
  const out = runWithDice(state.dice, (dice) => state.session.perform(key, dice));
  if (out.kind === 'need') return { ...state, request: out.request };
  const base = { ...state, dice: out.dice, request: null };
  if (!out.value.ok) return { ...base, pending: null, message: out.value.message };
  // Tras la acción del jugador siempre se juegan las fases automáticas (resolveAutomatic).
  return resumePending({
    ...base,
    session: out.value.session,
    pending: { kind: 'advance' },
  });
}

/** Repite la operación pendiente desde el mismo estado (el motor es atómico y puro). */
export function resumePending(state: PlayState): PlayState {
  const op = state.pending;
  if (!op) return state;
  return op.kind === 'advance' ? resumeAdvance(state) : resumePerform(state, op.key);
}
