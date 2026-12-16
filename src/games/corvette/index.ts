// Punto de entrada público de Lone Corvette: las tres funciones del motor y lo que la UI necesita.
export { legalActions } from './legalActions';
export { applyAction } from './applyAction';
export { resolveAutomatic } from './resolveAutomatic';
export { createGame } from './createGame';
export { parseTables } from './data/parseTables';
export { parseMissions } from './data/parseMissions';
export { RULES } from './ruleRefs';
export type { Action } from './action.types';
export type { GameState, Phase, Merchant, UBoat, Heinkel, Corvette } from './state.types';
export type { GameData, MissionData, TablesData } from './data/data.types';
export { serializeState } from './serializeState';
export { restoreState } from './restoreState';
export { stateInvariants } from './stateInvariants';
