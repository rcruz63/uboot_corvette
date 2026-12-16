// Falla si git versiona contenido de pago sin cifrar: content-src/, docs/protected/ o PDF.
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const FORBIDDEN = [/^content-src\//, /^docs\/protected\//, /\.pdf$/i];

function isForbidden(file) {
  return FORBIDDEN.some((rule) => rule.test(file));
}

/** De una lista de rutas versionadas, devuelve las prohibidas. */
export function findPlainContent(trackedFiles) {
  return trackedFiles.filter(isForbidden);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const tracked = execFileSync('git', ['ls-files'], { encoding: 'utf8' }).split('\n');
  const bad = findPlainContent(tracked.filter(Boolean));
  bad.forEach((file) => console.error(`Contenido protegido versionado: ${file}`));
  process.exit(bad.length > 0 ? 1 : 0);
}
