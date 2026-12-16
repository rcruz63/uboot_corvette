import { hexKey } from '../../engine/hex';
import type { GameState } from './state.types';
import { depthRank } from './core/depthRank';
import { isLandHex } from './core/isLandHex';
import { isOnBoard } from './core/isOnBoard';
import { isShallowHex } from './core/isShallowHex';
import { maxRankForHull } from './core/maxRankForHull';

function shipProblems(state: GameState): string[] {
  const keys = state.ships.map((s) => hexKey(s.hex));
  const repeated = new Set(keys).size !== keys.length;
  const misplaced = state.ships.some(
    (s) => !isOnBoard(state, s.hex) || isLandHex(state, s.hex),
  );
  return [
    ...(repeated ? ['two ships share a hex'] : []),
    ...(misplaced ? ['a ship is on land or off the map'] : []),
  ];
}

function submarineProblems(state: GameState): string[] {
  const { sub } = state;
  const rank = depthRank(sub.depth);
  const alive = state.status === 'playing' || state.status === 'won';
  const tooDeep = alive && sub.hull < 4 && rank > maxRankForHull(sub.hull);
  const shallowDeep = alive && isShallowHex(state, sub.hex) && rank > 1;
  return [
    ...(sub.hull < 0 || sub.hull > 4 ? ['hull out of range'] : []),
    ...(sub.tubes.length !== 5 ? ['tubes must be 5'] : []),
    ...(tooDeep ? ['depth deeper than the hull allows'] : []),
    ...(shallowDeep ? ['too deep for shallow water'] : []),
  ];
}

/** Comprueba que el estado respeta las reglas del libro; devuelve los problemas (vacío = válido). */
export function stateInvariants(state: GameState): readonly string[] {
  const ended = state.status !== 'playing';
  return [
    ...(state.detection < 0 || state.detection > 3 ? ['DL out of range'] : []),
    ...(state.ap !== null && state.ap < 0 ? ['negative AP'] : []),
    ...(state.planes.length > 2 ? ['more than 2 B24'] : []),
    ...(ended !== (state.phase === 'ended') ? ['phase and status disagree'] : []),
    ...shipProblems(state),
    ...submarineProblems(state),
  ];
}
