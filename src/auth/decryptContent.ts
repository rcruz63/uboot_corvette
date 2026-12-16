import { ContentError } from './ContentError';
import {
  FORMAT_VERSION,
  HEADER_LENGTH,
  IV_LENGTH,
  MAGIC,
  MAX_ITERATIONS,
  MIN_ITERATIONS,
  SALT_LENGTH,
} from './contentFormat';

// Web Crypto (navegador y Node ≥ 20): AES-GCM con clave PBKDF2-SHA256 derivada de la contraseña.

function readIterations(data: Uint8Array): number {
  const isFormat =
    MAGIC.every((byte, i) => data[i] === byte) && data[4] === FORMAT_VERSION;
  if (!isFormat || data.length < HEADER_LENGTH + SALT_LENGTH + IV_LENGTH + 16) {
    throw new ContentError('unsupported_format');
  }
  const iterations = new DataView(data.buffer, data.byteOffset).getUint32(5);
  if (iterations < MIN_ITERATIONS || iterations > MAX_ITERATIONS) {
    throw new ContentError('unsupported_format', 'iteraciones fuera de rango');
  }
  return iterations;
}

async function deriveKey(
  pass: string,
  salt: Uint8Array<ArrayBuffer>,
  iterations: number,
) {
  const material = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(pass),
    'PBKDF2',
    false,
    ['deriveKey'],
  );
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt'],
  );
}

/**
 * Descifra un archivo .enc y devuelve su texto. GCM autentica todo: una contraseña errónea y
 * un archivo manipulado dan el mismo error, porque no se pueden distinguir (y no hace falta).
 */
export async function decryptContent(
  data: Uint8Array,
  passphrase: string,
): Promise<string> {
  const iterations = readIterations(data);
  const saltEnd = HEADER_LENGTH + SALT_LENGTH;
  const ivEnd = saltEnd + IV_LENGTH;
  const key = await deriveKey(passphrase, data.slice(HEADER_LENGTH, saltEnd), iterations);
  const params = {
    name: 'AES-GCM',
    iv: data.slice(saltEnd, ivEnd),
    additionalData: data.slice(0, HEADER_LENGTH),
  };
  try {
    const plain = await crypto.subtle.decrypt(params, key, data.slice(ivEnd));
    return new TextDecoder().decode(plain);
  } catch {
    throw new ContentError('wrong_password_or_corrupt');
  }
}
