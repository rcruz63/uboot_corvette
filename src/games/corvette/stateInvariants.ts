import { hexKey } from '../../engine/hex';
import type { GameState } from './state.types';
import { isLandHex } from './core/isLandHex';
import { isOnBoard } from './core/isOnBoard';

function merchantProblems(state: GameState): string[] {
  const keys = [state.corvette.hex, ...state.merchants.map((m) => m.hex)].map(hexKey);
  const repeated = new Set(keys).size !== keys.length;
  const misplaced = state.merchants.some((m) => !isOnBoard(state, m.hex));
  const onLand = isLandHex(state, state.corvette.hex);
  return [
    ...(repeated ? ['two ships share a hex'] : []),
    ...(misplaced ? ['a merchant is off the map'] : []),
    ...(onLand ? ['the Corvette is on land'] : []),
  ];
}

function uboatProblems(state: GameState): string[] {
  const ids = state.uboats.map((u) => u.id);
  const badSurface = state.uboats.some((u) => u.surfaced && (u.dl !== 3 || !u.damaged));
  const outside = state.uboats.some((u) => !isOnBoard(state, u.hex));
  return [
    ...(new Set(ids).size !== ids.length ? ['duplicate U-Boat id'] : []),
    ...(badSurface ? ['only a damaged DL3 can be surfaced'] : []),
    ...(outside ? ['a U-Boat is off the map'] : []),
    ...(state.dl0 < 0 ? ['negative DL0 track'] : []),
    ...(state.planes.length > 2 && state.status === 'playing'
      ? ['more than 2 Heinkel']
      : []),
  ];
}

/** Comprueba que el estado respeta las reglas del libro; devuelve los problemas (vacío = válido). */
export function stateInvariants(state: GameState): readonly string[] {
  const ended = state.status !== 'playing';
  const { hull } = state.corvette;
  return [
    ...(hull < 0 || hull > 3 ? ['hull out of range'] : []),
    ...(state.ap !== null && state.ap < 0 ? ['negative AP'] : []),
    ...(ended !== (state.phase === 'ended') ? ['phase and status disagree'] : []),
    ...merchantProblems(state),
    ...uboatProblems(state),
  ];
}
