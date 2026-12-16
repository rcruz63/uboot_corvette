// Falla si src/ o scripts/ tienen bucles anidados o `if` anidados (steering/code-style.md).
import { readFileSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import { findNesting } from './lib/findNesting.mjs';
import { walkFiles } from './lib/walkFiles.mjs';

const CODE = ['.ts', '.mjs'];

/** Revisa todo el código de `src/` y `scripts/` bajo `root`. */
export function checkNesting(root) {
  return ['src', 'scripts']
    .flatMap((dir) => walkFiles(root, join(root, dir)))
    .filter((file) => CODE.includes(extname(file)))
    .flatMap((file) => nestingOf(root, file));
}

function nestingOf(root, file) {
  const found = findNesting(readFileSync(file, 'utf8'), file);
  return found.map((v) => ({ ...v, file: relative(root, file) }));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const bad = checkNesting(process.cwd());
  bad.forEach((v) => console.error(`${v.file}:${v.line}: ${v.kind}`));
  process.exit(bad.length > 0 ? 1 : 0);
}
