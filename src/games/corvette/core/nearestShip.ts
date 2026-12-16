import { pickAtRandom, type Dice } from '../../../engine';
import type { Hex } from '../../../engine/hex';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { shipsInLines, type LineHit } from './shipsInLines';

export interface NearestResult {
  readonly state: GameState;
  readonly hit: LineHit | null;
}

/** Barcos a distancia mínima entre las 6 líneas (p. 17-19). */
function closest(hits: readonly LineHit[]): readonly LineHit[] {
  const best = Math.min(...hits.map((h) => h.range));
  return hits.filter((h) => h.range === best);
}

/**
 * Barco más cercano en línea recta, con visión y rango 1..`max`. Empate: al azar
 * (dudas.es.md nº 4 y 1; vídeo 42:10). Sin barco devuelve `hit: null`.
 */
export function nearestShip(
  state: GameState,
  dice: Dice,
  from: Hex,
  max: number,
  purpose: string,
): NearestResult {
  const hits = shipsInLines(state, from, max);
  if (hits.length === 0) return { state, hit: null };
  const tied = closest(hits);
  if (tied.length === 1) return { state, hit: tied[0] as LineHit };
  const pick = pickAtRandom(state, dice, tied, purpose, RULES.randomChoice);
  return { state: pick.state, hit: pick.choice };
}
