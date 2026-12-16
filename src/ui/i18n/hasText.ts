import { es, type TextKey } from './es';

/** ¿Existe esta clave? Sirve para claves construidas en tiempo de ejecución. */
export function hasText(key: string): key is TextKey {
  return Object.hasOwn(es, key);
}
