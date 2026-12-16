// Convierte content-src/ (sin cifrar, no se sube) en content/*.enc (cifrado, sí se sube).
// Uso: CONTENT_PASSPHRASE=... node scripts/encrypt-content.mjs [carpeta-origen] [carpeta-destino]
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { encryptContent } from './lib/encryptContent.mjs';
import { groupContent } from './lib/groupContent.mjs';
import { readPassphrase } from './lib/readPassphrase.mjs';

function writeBundle(outDir, name, files, passphrase) {
  const json = JSON.stringify({ version: 1, files });
  writeFileSync(
    join(outDir, `${name}.enc`),
    encryptContent(Buffer.from(json), passphrase),
  );
  console.error(`content/${name}.enc: ${Object.keys(files).length} archivos`);
}

/** Cifra cada paquete de `srcDir` en `outDir`. Devuelve los nombres escritos. */
export function encryptAll(srcDir, outDir, passphrase) {
  const groups = groupContent(srcDir);
  mkdirSync(outDir, { recursive: true });
  const names = Object.keys(groups);
  names.forEach((name) => writeBundle(outDir, name, groups[name], passphrase));
  return names;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const passphrase = await readPassphrase();
  const names = encryptAll(
    process.argv[2] ?? 'content-src',
    process.argv[3] ?? 'content',
    passphrase,
  );
  process.exit(names.length > 0 ? 0 : 1);
}
