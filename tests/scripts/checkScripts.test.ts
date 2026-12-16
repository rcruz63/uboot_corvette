import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
// @ts-expect-error módulo .mjs sin tipos
import { findLongFiles } from '../../scripts/check-file-length.mjs';
// @ts-expect-error módulo .mjs sin tipos
import { checkNesting } from '../../scripts/check-nesting.mjs';
// @ts-expect-error módulo .mjs sin tipos
import { findPlainContent } from '../../scripts/check-no-plain-content.mjs';

let root = '';
beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'checks-'));
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

const lines = (n: number): string => 'a\n'.repeat(n);

describe('check-file-length', () => {
  it('marca solo lo que pasa de 200 líneas e ignora carpetas excluidas', () => {
    mkdirSync(join(root, 'content-src'));
    writeFileSync(join(root, 'ok.md'), lines(200));
    writeFileSync(join(root, 'long.md'), lines(201));
    writeFileSync(join(root, 'content-src', 'big.md'), lines(500));
    expect(findLongFiles(root)).toEqual([{ file: 'long.md', lines: 201 }]);
  });
});

describe('check-nesting', () => {
  it('revisa src/ y scripts/ y reporta archivo y línea', () => {
    mkdirSync(join(root, 'src'));
    writeFileSync(join(root, 'src', 'bad.ts'), 'if (a) {\n  if (b) {}\n}\n');
    writeFileSync(join(root, 'ok.ts'), 'if (a) { if (b) {} }');
    const found = checkNesting(root) as { file: string; line: number }[];
    expect(found.map((v) => [v.file, v.line])).toEqual([[join('src', 'bad.ts'), 2]]);
  });
});

describe('check-no-plain-content', () => {
  it('rechaza content-src, docs/protected y PDF; acepta content/*.enc', () => {
    const files = [
      'content/a.enc',
      'content-src/a.md',
      'docs/protected/x.txt',
      'docs/Libro.PDF',
    ];
    expect(findPlainContent(files)).toEqual(files.slice(1));
  });

  it('rechaza en content/ todo lo que no sea .enc', () => {
    expect(
      findPlainContent(['content/uboat.enc', 'content/uboat.md', 'content/x/a.json']),
    ).toEqual(['content/uboat.md', 'content/x/a.json']);
  });
});
