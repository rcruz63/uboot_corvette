import { ALL_DIRECTIONS } from '../../../engine/hex';
import type { Action } from '../action.types';

/** Preparación (p. 8): la orientación de la corbeta se elige. */
export function legalSetup(): readonly Action[] {
  return ALL_DIRECTIONS.map((facing): Action => ({ type: 'SETUP', facing }));
}
