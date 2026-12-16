// Punto de entrada público de Lone U-Boat: las tres funciones del motor y lo que la UI necesita.
export { legalActions } from './legalActions';
export { applyAction } from './applyAction';
export { resolveAutomatic } from './resolveAutomatic';
export { createGame } from './createGame';
export { parseTables } from './data/parseTables';
export { parseMissions } from './data/parseMissions';
export { RULES } from './ruleRefs';
export type { Action } from './action.types';
export type { GameState, Phase, Ship, Plane, Submarine } from './state.types';
export type { GameData, MissionData, TablesData, Depth } from './data/data.types';
export { serializeState } from './serializeState';
export { restoreState } from './restoreState';
export { stateInvariants } from './stateInvariants';
