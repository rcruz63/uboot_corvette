// Recorre el repo sin entrar en carpetas ignoradas (contenido de pago, dependencias, salida).
import { existsSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const SKIPPED = ['.git', 'node_modules', 'dist', 'content-src', 'docs/protected'];

function isSkipped(root, path) {
  const rel = relative(root, path).split('\\').join('/');
  return SKIPPED.includes(rel);
}

/** Devuelve las rutas de todos los archivos bajo `root`, salvo las carpetas omitidas. */
export function walkFiles(root, dir = root) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (isSkipped(root, path)) return [];
    return entry.isDirectory() ? walkFiles(root, path) : [path];
  });
}
