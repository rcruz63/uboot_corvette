import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
// @ts-expect-error módulo .mjs sin tipos
import { encryptAll } from '../../scripts/encrypt-content.mjs';
import { decryptContent } from '../../src/auth/decryptContent';
import { parseBundle } from '../../src/auth/parseBundle';

let root = '';
beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'enc-'));
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

it('cifra content-src de mentira en un .enc por paquete y se descifra de vuelta', async () => {
  mkdirSync(join(root, 'src', 'rules'), { recursive: true });
  writeFileSync(join(root, 'src', 'rules', 'uboat.es.md'), '# Falso');
  writeFileSync(join(root, 'src', 'rules', 'INDEX.es.md'), '# Índice falso');
  const originalLog = console.error;
  console.error = () => undefined;
  const names = encryptAll(join(root, 'src'), join(root, 'out'), 'clave') as string[];
  console.error = originalLog;
  expect(names.sort()).toEqual(['common', 'uboat']);
  const bytes = new Uint8Array(readFileSync(join(root, 'out', 'uboat.enc')));
  const files = parseBundle(await decryptContent(bytes, 'clave'));
  expect(files).toEqual({ 'rules/uboat.es.md': '# Falso' });
}, 20_000);
