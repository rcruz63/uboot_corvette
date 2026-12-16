import type { GameState } from './state.types';

/** Texto JSON de la partida SIN los datos de los libros (contenido de pago, no se guarda). */
export function serializeState(state: GameState): string {
  const { data: _data, ...saved } = state;
  void _data;
  return JSON.stringify(saved);
}
