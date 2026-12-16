import { tablesSchema } from './tablesSchema';
import type { TablesData } from './data.types';

/** Valida el JSON de tablas en la frontera: nunca se asume correcto (code-style.md). */
export function parseTables(json: unknown): TablesData {
  return tablesSchema.parse(json);
}
