import type { Direction, Hex } from '../../../engine/hex';
import type { GameState } from '../state.types';

/** Un barco cualquiera (corbeta o mercante) visto por el enemigo. */
export interface ShipView {
  readonly id: string;
  readonly hex: Hex;
  readonly facing: Direction;
  readonly isCorvette: boolean;
}

export const CORVETTE_ID = 'CORVETTE';

/** Todos los barcos del mapa: la corbeta primero y después los mercantes. */
export function shipViews(state: GameState): readonly ShipView[] {
  const { corvette } = state;
  const own: ShipView = {
    id: CORVETTE_ID,
    hex: corvette.hex,
    facing: corvette.facing,
    isCorvette: true,
  };
  const others = state.merchants.map((m): ShipView => ({
    id: m.id,
    hex: m.hex,
    facing: m.facing,
    isCorvette: false,
  }));
  return [own, ...others];
}
