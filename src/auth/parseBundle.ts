import { ContentError } from './ContentError';
import { bundleSchema, type ContentFiles } from './content.types';

/** Valida el JSON descifrado de un paquete. Texto que no encaja = contenido inválido. */
export function parseBundle(text: string): ContentFiles {
  try {
    return bundleSchema.parse(JSON.parse(text)).files;
  } catch {
    throw new ContentError('invalid_content');
  }
}
