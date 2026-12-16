// Falla si git versiona contenido de pago sin cifrar: content-src/, docs/protected/, PDF,
// o cualquier archivo de content/ que no sea .enc cifrado.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const FORBIDDEN = [
  /^content-src\//,
  /^docs\/protected\//,
  /\.pdf$/i,
  /^content\/(?!.*\.enc$)/,
];

function isForbidden(file) {
  return FORBIDDEN.some((rule) => rule.test(file));
}

/** De una lista de rutas versionadas, devuelve las prohibidas. */
export function findPlainContent(trackedFiles) {
  return trackedFiles.filter(isForbidden);
}

/** Un .enc que no empieza por la marca "UBC1" es texto sin cifrar con otro nombre. */
export function findFakeEncrypted(trackedFiles) {
  return trackedFiles
    .filter((file) => /^content\/.*\.enc$/.test(file))
    .filter((file) => !readFileSync(file).subarray(0, 4).equals(Buffer.from('UBC1')));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const tracked = execFileSync('git', ['ls-files'], { encoding: 'utf8' }).split('\n');
  const files = tracked.filter(Boolean);
  const bad = [...findPlainContent(files), ...findFakeEncrypted(files)];
  bad.forEach((file) => console.error(`Contenido protegido versionado: ${file}`));
  process.exit(bad.length > 0 ? 1 : 0);
}
