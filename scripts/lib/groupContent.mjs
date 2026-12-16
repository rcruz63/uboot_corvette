// Reparte los archivos de content-src/ en paquetes: uno por juego y uno común.
import { readFileSync } from 'node:fs';
import { extname, relative } from 'node:path';
import { walkFilesIn } from './walkFilesIn.mjs';

const EXTENSIONS = ['.md', '.json'];

/** Nombre del paquete al que pertenece una ruta relativa (con "/"). */
export function bundleOf(relPath) {
  if (/uboat/.test(relPath)) return 'uboat';
  if (/corvette/.test(relPath)) return 'corvette';
  return 'common';
}

function toEntry(root, file) {
  const rel = relative(root, file).split('\\').join('/');
  return [rel, readFileSync(file, 'utf8')];
}

function addEntry(groups, [rel, text]) {
  const name = bundleOf(rel);
  groups[name] = { ...groups[name], [rel]: text };
  return groups;
}

/** Devuelve { uboat: {ruta: texto}, corvette: {...}, common: {...} }. Ignora imágenes. */
export function groupContent(root) {
  return walkFilesIn(root)
    .filter((file) => EXTENSIONS.includes(extname(file)))
    .map((file) => toEntry(root, file))
    .reduce(addEntry, {});
}
