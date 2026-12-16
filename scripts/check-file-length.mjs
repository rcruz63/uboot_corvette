// Falla si un archivo de código o .md supera 200 líneas (steering/code-style.md).
import { readFileSync } from 'node:fs';
import { extname, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import { walkFiles } from './lib/walkFiles.mjs';

const CHECKED = ['.ts', '.mjs', '.js', '.md', '.html'];

/** Lista los archivos que pasan de `max` líneas, con su tamaño. */
export function findLongFiles(root, max = 200) {
  return walkFiles(root)
    .filter((file) => CHECKED.includes(extname(file)))
    .map((file) => ({ file: relative(root, file), lines: countLines(file) }))
    .filter((entry) => entry.lines > max);
}

function countLines(file) {
  return readFileSync(file, 'utf8').split('\n').length - 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const long = findLongFiles(process.cwd());
  long.forEach((e) => console.error(`${e.file}: ${e.lines} líneas (máximo 200)`));
  process.exit(long.length > 0 ? 1 : 0);
}
