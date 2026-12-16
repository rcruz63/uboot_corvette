import type { Action } from '../action.types';

/** Clave estable de una acción (claves ordenadas) para compararla con las que ofrece `legalActions`. */
export function actionKey(action: Action): string {
  const sorted = Object.entries(action).sort(([a], [b]) => a.localeCompare(b));
  return JSON.stringify(sorted);
}
