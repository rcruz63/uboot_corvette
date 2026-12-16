import { hasText } from './hasText';
import { t, type TextParams } from './t';

/** Como `t`, pero con clave calculada (p. ej. `uboat.depth.${depth}`). Si falta, devuelve la clave. */
export function tDyn(key: string, params: TextParams = {}): string {
  return hasText(key) ? t(key, params) : key;
}
