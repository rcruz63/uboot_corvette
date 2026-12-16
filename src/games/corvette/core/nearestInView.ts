import { pickAtRandom, type Dice } from '../../../engine';
import { hexDistance, type Hex } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { canSee } from './canSee';
import { shipViews, type ShipView } from './shipViews';

/**
 * Barco más cercano con visión a Rango 1..`max` (cañón de cubierta, p. 17). Empate: al azar.
 * Devuelve `null` si no hay ninguno.
 */
export function nearestInView(
  state: GameState,
  dice: Dice,
  from: Hex,
  max: number,
  purpose: string,
): { readonly state: GameState; readonly ship: ShipView | null } {
  const near = shipViews(state).filter((s) => {
    const range = hexDistance(from, s.hex);
    return range >= 1 && range <= max && canSee(state, from, s.hex);
  });
  const best = Math.min(...near.map((s) => hexDistance(from, s.hex)));
  const tied = near.filter((s) => hexDistance(from, s.hex) === best);
  if (tied.length === 0) return { state, ship: null };
  if (tied.length === 1) return { state, ship: tied[0] as ShipView };
  const pick = pickAtRandom(state, dice, tied, purpose, RULES.randomChoice);
  return { state: pick.state, ship: pick.choice };
}
