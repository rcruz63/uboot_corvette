// Lista recursiva de archivos de una carpeta concreta (a diferencia de walkFiles, no omite content-src).
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export function walkFilesIn(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walkFilesIn(path) : [path];
  });
}
