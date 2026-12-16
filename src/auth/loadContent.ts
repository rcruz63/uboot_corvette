import { ContentError } from './ContentError';
import type { ContentFiles } from './content.types';
import { decryptContent } from './decryptContent';
import { parseBundle } from './parseBundle';

export type Fetcher = (url: string) => Promise<Uint8Array>;

async function loadOne(
  url: string,
  passphrase: string,
  fetcher: Fetcher,
): Promise<ContentFiles> {
  const bytes = await fetcher(url).catch(() => {
    throw new ContentError('not_available', url);
  });
  return parseBundle(await decryptContent(bytes, passphrase));
}

/**
 * Descarga y descifra los paquetes `urls` (nombre -> URL) con la contraseña y los une en un
 * solo mapa de archivos. La contraseña solo vive en memoria durante esta llamada.
 */
export async function loadContent(
  urls: Readonly<Record<string, string>>,
  passphrase: string,
  fetcher: Fetcher,
): Promise<ContentFiles> {
  const parts = await Promise.all(
    Object.values(urls).map((url) => loadOne(url, passphrase, fetcher)),
  );
  return Object.assign({}, ...parts) as ContentFiles;
}
