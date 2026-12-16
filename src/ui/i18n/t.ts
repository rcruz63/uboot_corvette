import { es, type TextKey } from './es';

export type TextParams = Readonly<Record<string, string | number>>;

/** Devuelve el texto de la clave y sustituye `{nombre}` por los parámetros. */
export function t(key: TextKey, params: TextParams = {}): string {
  const text: string = es[key];
  return text.replace(/\{(\w+)\}/g, (whole, name: string) =>
    String(params[name] ?? whole),
  );
}
