import { pickAtRandom, type Dice } from '../../../engine';
import {
  hexEquals,
  relativeBearing,
  type Direction,
  type Hex,
} from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { decideTurn } from './decideTurn';

export interface TurnChoice {
  readonly state: GameState;
  readonly side: 'left' | 'right' | null;
}

/** Decide el lado del giro hacia `target`, tirando 1d6 si el libro manda "al azar" (dudas nº 1). */
export function chooseTurnSide(
  state: GameState,
  dice: Dice,
  from: { readonly hex: Hex; readonly facing: Direction },
  target: Hex,
  blocked: boolean,
  who: string,
): TurnChoice {
  const same = hexEquals(from.hex, target);
  const bearing = same ? 0 : relativeBearing(from.hex, target, from.facing);
  const decision = decideTurn(same, bearing, blocked);
  if (decision === 'none') return { state, side: null };
  if (decision === 'toward') return { state, side: bearing > 0 ? 'right' : 'left' };
  const pick = pickAtRandom(
    state,
    dice,
    ['left', 'right'] as const,
    `${who} random turn`,
    RULES.randomChoice,
  );
  return { state: pick.state, side: pick.choice };
}
