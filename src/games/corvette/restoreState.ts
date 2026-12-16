import type { GameData } from './data/data.types';
import type { GameState } from './state.types';
import { stateSchema } from './data/stateSchema';

/**
 * Restaura una partida guardada: valida el JSON en la frontera (nunca se asume correcto) y le
 * vuelve a poner los datos de los libros. Lanza `ZodError` si el archivo está corrupto.
 */
export function restoreState(json: string, data: GameData): GameState {
  const saved = stateSchema.parse(JSON.parse(json));
  return { ...saved, data };
}
