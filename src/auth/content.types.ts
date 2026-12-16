import { z } from 'zod';

/** Texto de cada archivo de contenido, por ruta relativa (p. ej. "rules/uboat.es.md"). */
export type ContentFiles = Readonly<Record<string, string>>;

/** Lo que hay dentro de cada .enc una vez descifrado; se valida siempre en la frontera. */
export const bundleSchema = z.object({
  version: z.literal(1),
  files: z.record(z.string(), z.string()),
});
