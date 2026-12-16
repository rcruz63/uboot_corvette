// Cifra un buffer con AES-GCM. Formato versionado (content-protection.md, regla 2):
// "UBC1" | versión(1) | iteraciones PBKDF2 (u32 BE) | sal(16) | IV(12) | cifrado + etiqueta GCM.
import { createCipheriv, pbkdf2Sync, randomBytes } from 'node:crypto';

export const MAGIC = Buffer.from('UBC1');
export const FORMAT_VERSION = 1;
export const DEFAULT_ITERATIONS = 600_000;
const HEADER_LENGTH = 4 + 1 + 4;

function buildHeader(iterations) {
  const header = Buffer.alloc(HEADER_LENGTH);
  MAGIC.copy(header, 0);
  header.writeUInt8(FORMAT_VERSION, 4);
  header.writeUInt32BE(iterations, 5);
  return header;
}

/**
 * Sal e IV nuevos en cada archivo: así dos cifrados del mismo texto nunca coinciden y no se
 * reutiliza nunca un IV con la misma clave. La cabecera va como dato autenticado (AAD): si
 * alguien cambia las iteraciones, el descifrado falla.
 */
export function encryptContent(plain, passphrase, iterations = DEFAULT_ITERATIONS) {
  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const key = pbkdf2Sync(passphrase, salt, iterations, 32, 'sha256');
  const header = buildHeader(iterations);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  cipher.setAAD(header);
  const body = Buffer.concat([cipher.update(plain), cipher.final(), cipher.getAuthTag()]);
  return Buffer.concat([header, salt, iv, body]);
}
