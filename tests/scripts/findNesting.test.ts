import { describe, expect, it } from 'vitest';
// @ts-expect-error módulo .mjs sin tipos
import { findNesting } from '../../scripts/lib/findNesting.mjs';

const kinds = (code: string): string[] =>
  (findNesting(code) as { kind: string }[]).map((v) => v.kind);

describe('findNesting', () => {
  it('acepta código plano y cadenas else if', () => {
    const code = 'if (a) {x()} else if (b) {y()} else {z()}\nfor (const i of l) {f(i)}';
    expect(kinds(code)).toEqual([]);
  });

  it('detecta if dentro de if', () => {
    expect(kinds('if (a) { if (b) { x(); } }')).toEqual(['if dentro de if']);
  });

  it('detecta if dentro de else', () => {
    expect(kinds('if (a) { x(); } else { if (b) { y(); } }')).toEqual([
      'if dentro de if',
    ]);
  });

  it('detecta bucle dentro de bucle', () => {
    expect(kinds('for (;;) { while (a) { x(); } }')).toEqual(['bucle dentro de bucle']);
  });

  it('detecta callback de array dentro de bucle y dentro de otro callback', () => {
    expect(kinds('for (const a of l) { a.map((x) => x); }')).toHaveLength(1);
    expect(kinds('l.map((a) => a.filter((b) => b));')).toHaveLength(1);
  });

  it('una función con nombre dentro de un bucle empieza de cero', () => {
    expect(kinds('for (;;) { function f() { for (;;) {} } }')).toEqual([]);
  });
});
