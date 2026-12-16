import { describe, expect, it } from 'vitest';
// @ts-expect-error módulo .mjs sin tipos
import { encryptContent } from '../../scripts/lib/encryptContent.mjs';
// @ts-expect-error módulo .mjs sin tipos
import { bundleOf } from '../../scripts/lib/groupContent.mjs';
import { ContentError } from '../../src/auth/ContentError';
import { decryptContent } from '../../src/auth/decryptContent';
import { loadContent } from '../../src/auth/loadContent';

// Datos inventados: nada de los libros. 10 000 iteraciones (el mínimo) para que sea rápido.
const encrypt = (text: string, pass: string): Uint8Array =>
  new Uint8Array(encryptContent(Buffer.from(text), pass, 10_000) as Buffer);

describe('decryptContent', () => {
  it('descifra lo que cifra el script (mismo formato en Node y navegador)', async () => {
    expect(await decryptContent(encrypt('hola ñandú', 'clave'), 'clave')).toBe(
      'hola ñandú',
    );
  });

  it('cada cifrado usa sal e IV nuevos', () => {
    const a = encrypt('x', 'k');
    const b = encrypt('x', 'k');
    expect(Buffer.from(a).equals(Buffer.from(b))).toBe(false);
  });

  it('falla con contraseña errónea', async () => {
    const promise = decryptContent(encrypt('secreto', 'buena'), 'mala');
    await expect(promise).rejects.toMatchObject({ code: 'wrong_password_or_corrupt' });
  });

  it('falla si se manipula cualquier byte', async () => {
    const data = encrypt('secreto', 'clave');
    for (const index of [6, 12, 30, data.length - 1]) {
      const copy = data.slice();
      copy[index] = (copy[index] ?? 0) ^ 1;
      await expect(decryptContent(copy, 'clave')).rejects.toBeInstanceOf(ContentError);
    }
  });

  it('rechaza un formato desconocido', async () => {
    const promise = decryptContent(new Uint8Array(64), 'clave');
    await expect(promise).rejects.toMatchObject({ code: 'unsupported_format' });
  });
});

describe('loadContent', () => {
  const bundle = JSON.stringify({ version: 1, files: { 'rules/a.es.md': '# A' } });
  const other = JSON.stringify({ version: 1, files: { 'data/b.json': '{}' } });
  const blobs: Record<string, Uint8Array> = {
    '/a.enc': encrypt(bundle, 'clave'),
    '/b.enc': encrypt(other, 'clave'),
    '/mala.enc': encrypt('{"version":2}', 'clave'),
  };
  const fetcher = async (url: string): Promise<Uint8Array> => {
    const found = blobs[url];
    if (!found) throw new Error('404');
    return found;
  };

  it('une los paquetes', async () => {
    const files = await loadContent({ a: '/a.enc', b: '/b.enc' }, 'clave', fetcher);
    expect(Object.keys(files).sort()).toEqual(['data/b.json', 'rules/a.es.md']);
  });

  it('valida el contenido descifrado', async () => {
    const promise = loadContent({ m: '/mala.enc' }, 'clave', fetcher);
    await expect(promise).rejects.toMatchObject({ code: 'invalid_content' });
  });

  it('avisa si falta el archivo', async () => {
    const promise = loadContent({ x: '/nada.enc' }, 'clave', fetcher);
    await expect(promise).rejects.toMatchObject({ code: 'not_available' });
  });
});

describe('bundleOf', () => {
  it('reparte por juego', () => {
    expect(bundleOf('rules/uboat.es.md')).toBe('uboat');
    expect(bundleOf('data/corvette/missions.json')).toBe('corvette');
    expect(bundleOf('rules/INDEX.es.md')).toBe('common');
  });
});
