import { logEvent } from '../../../engine';
import { formatHexId, hexNeighbor, type Direction } from '../../../engine/hex';
import type { GameState, UBoat } from '../state.types';
import { RULES } from '../ruleRefs';
import { updateUboat } from '../core/updateUboat';

/** Avanza 1 hex por la línea hacia un barco (p. 19, dados 1-3 de DL1 y DL2). */
export function moveUboatToward(
  state: GameState,
  uboat: UBoat,
  dir: Direction,
): GameState {
  const target = hexNeighbor(uboat.hex, dir);
  const moved = updateUboat(state, { ...uboat, hex: target });
  return logEvent(
    moved,
    RULES.uboatDl12,
    `${uboat.id} closes in: ${formatHexId(target)}`,
  );
}
