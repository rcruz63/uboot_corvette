import type { ContentFiles } from '../../auth/content.types';
import { ContentError } from '../../auth/ContentError';

/** Lee un archivo JSON del contenido descifrado. Falta o no es JSON = contenido inválido. */
export function readJsonFile(files: ContentFiles, path: string): unknown {
  const text = files[path];
  if (text === undefined) throw new ContentError('invalid_content', `falta ${path}`);
  try {
    return JSON.parse(text);
  } catch {
    throw new ContentError('invalid_content', path);
  }
}
