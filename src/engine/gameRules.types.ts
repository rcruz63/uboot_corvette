import type { Dice } from './dice.types';
import type { ApplyResult } from './result.types';

/** Las tres funciones que ofrece cada juego (regla de oro): la UI solo habla con ellas. */
export interface GameRules<S, A> {
  legalActions(state: S): readonly A[];
  applyAction(state: S, action: A, dice: Dice): ApplyResult<S>;
  resolveAutomatic(state: S, dice: Dice): S;
}
