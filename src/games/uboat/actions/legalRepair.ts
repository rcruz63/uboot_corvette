import type { Action } from '../action.types';
import type { GameState } from '../state.types';
import { affordableCost } from './canAfford';
import { combinations } from './combinations';

function tubeRepairs(state: GameState): readonly Action[] {
  const broken = state.sub.tubes.flatMap((t, i) => (t === 'damaged' ? [i + 1] : []));
  const sizes = [1, 2].filter((n) => n <= broken.length);
  return sizes
    .flatMap((n) => combinations(broken, n))
    .map((tubes): Action => ({ type: 'REPAIR', target: 'tubes', tubes }));
}

/**
 * REPAIR (p. 10-11): el casco nunca. Flak y cañón de cubierta solo en Superficie; motor y tubos
 * a cualquier profundidad si el Ingeniero vive y, si murió, solo en Superficie.
 */
export function legalRepair(state: GameState): readonly Action[] {
  if (affordableCost(state, 'REPAIR') === undefined) return [];
  const { sub } = state;
  const surface = sub.depth === 'surface';
  const anywhere = sub.crew.engineer || surface;
  const out: Action[] = [];
  if (sub.engineDamaged && anywhere)
    out.push({ type: 'REPAIR', target: 'engine', tubes: [] });
  if (sub.flakDamaged && surface) out.push({ type: 'REPAIR', target: 'flak', tubes: [] });
  if (sub.deckGunDamaged && surface)
    out.push({ type: 'REPAIR', target: 'deckGun', tubes: [] });
  return anywhere ? [...out, ...tubeRepairs(state)] : out;
}
