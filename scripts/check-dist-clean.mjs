// Tras `vite build`: falla si dist/ lleva contenido sin cifrar (el modo local de desarrollo
// no debe colarse nunca en producción). Los datos de pago solo pueden ir como .enc.
import { readFileSync } from 'node:fs';
import { extname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { walkFilesIn } from './lib/walkFilesIn.mjs';

const TEXT_EXTENSIONS = ['.js', '.html', '.json', '.md', '.css'];

/** Archivos de `distDir` que huelen a contenido sin cifrar. */
export function findPlainInDist(distDir) {
  return walkFilesIn(distDir).filter((file) => {
    if (['.md', '.pdf'].includes(extname(file).toLowerCase())) return true;
    if (!TEXT_EXTENSIONS.includes(extname(file))) return false;
    return /content-src\/|devContent/.test(readFileSync(file, 'utf8'));
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const bad = findPlainInDist(process.argv[2] ?? 'dist');
  bad.forEach((file) => console.error(`Contenido sin cifrar en el build: ${file}`));
  process.exit(bad.length > 0 ? 1 : 0);
}
