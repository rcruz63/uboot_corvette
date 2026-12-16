import { formatHexId, type Hex } from '../../../engine/hex';
import type { GameState } from '../state.types';

/** ¿Existe el hex en el mapa? Los mapas de Corvette no son un rectángulo completo (imagenes-corvette.es.md). */
export function isOnBoard(state: GameState, hex: Hex): boolean {
  const id = formatHexId(hex);
  const range = state.data.mission.columns[id.charAt(0)];
  if (!range || hex.q < 0) return false;
  const row = Number(id.slice(1));
  return row >= range[0] && row <= range[1];
}
