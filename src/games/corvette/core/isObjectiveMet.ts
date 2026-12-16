import type { GameState } from '../state.types';

/** Las misiones 6 y 9 piden destruir todos los U-Boats (track DL0 incluido, dudas.es.md nº 20). */
function allUboatsGone(state: GameState): boolean {
  return state.dl0 === 0 && state.uboats.length === 0;
}

/**
 * ¿Se cumple ya la condición del objetivo? Para 'destroyAndExit' y 'rescue' solo es la parte
 * previa a salir del mapa (p. 32, 42): la salida la hace el jugador con MOVE.
 */
export function isObjectiveMet(state: GameState): boolean {
  switch (state.data.mission.objective.kind) {
    case 'escort':
      return state.merchants.length === 0 && state.escaped > 0;
    case 'rescue':
      return state.rescued;
    case 'destroyAll':
      return allUboatsGone(state) && state.planes.length === 0;
    case 'destroyAndExit':
      return allUboatsGone(state);
  }
}
