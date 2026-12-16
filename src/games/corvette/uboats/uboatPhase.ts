import type { Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { activateDl0 } from './activateDl0';
import { activateUboat } from './activateUboat';

/** Orden de activación (p. 17): todos los DL3, luego DL2 y DL1; libre dentro de cada nivel. */
function idsAtLevel(state: GameState, dl: number): string[] {
  return state.uboats.filter((u) => u.dl === dl).map((u) => u.id);
}

function activationOrder(state: GameState): readonly string[] {
  // DUDA-MOTOR-C 9: dentro de un nivel se usa el orden de aparición en el mapa.
  return [3, 2, 1].flatMap((dl) => idsAtLevel(state, dl));
}

/**
 * Fase 4, U-Boats (p. 16-20): automática. Primero los DL3, DL2 y DL1; al final, un d6 por cada
 * U-Boat del track DL0 (se cuentan al empezar la fase).
 */
export function uboatPhase(state: GameState, dice: Dice): GameState {
  const ids = activationOrder(state);
  const track = state.dl0;
  const afterMap = ids.reduce((current, id) => activateUboat(current, dice, id), state);
  return Array.from({ length: track }).reduce<GameState>(
    (current) => activateDl0(current, dice),
    afterMap,
  );
}
