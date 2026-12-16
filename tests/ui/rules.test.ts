import { describe, expect, it } from 'vitest';
import { buildRulesIndex } from '../../src/ui/rules/buildRulesIndex';
import { findRuleSection } from '../../src/ui/rules/findRuleSection';
import { parseSections } from '../../src/ui/rules/parseSections';
import { searchSections } from '../../src/ui/rules/searchSections';
import { splitBlocks } from '../../src/ui/rules/splitBlocks';
import { translateResult } from '../../src/ui/game/translateResult';

// Texto inventado: nada de los libros.
const MD = `# Juego falso

Intro.

## 3. Preparación (p. 8)

Coloca las fichas.

### Detalle

- uno
- dos

## 4. Movimiento (p. 9)

| a | b |
|---|---|
| 1 | 2 |
`;

describe('parseSections', () => {
  it('parte por # y ## y deja los ### dentro', () => {
    const sections = parseSections('uboat', MD);
    expect(sections.map((s) => s.title)).toEqual([
      'Juego falso',
      '3. Preparación (p. 8)',
      '4. Movimiento (p. 9)',
    ]);
    expect(sections[1]?.body).toContain('### Detalle');
  });

  it('los ids son estables y sin tildes', () => {
    expect(parseSections('uboat', MD)[1]?.id).toBe('uboat#3-preparacion-p-8');
    expect(parseSections('uboat', MD)[1]?.id).toBe(parseSections('uboat', MD)[1]?.id);
  });
});

describe('searchSections', () => {
  const sections = parseSections('uboat', MD);
  it('busca sin tildes ni mayúsculas, todas las palabras', () => {
    expect(searchSections(sections, 'PREPARACION fichas').map((s) => s.title)).toEqual([
      '3. Preparación (p. 8)',
    ]);
    expect(searchSections(sections, 'zzz')).toEqual([]);
  });
  it('sin consulta devuelve todo', () => {
    expect(searchSections(sections, '  ')).toHaveLength(3);
  });
});

describe('enlace de reglas', () => {
  it('lleva el id del registro a su sección por prefijo de título', () => {
    const sections = parseSections('uboat', MD);
    expect(findRuleSection('uboat.setup', sections)?.title).toBe('3. Preparación (p. 8)');
    expect(findRuleSection('uboat.nope', sections)).toBeUndefined();
  });
});

describe('buildRulesIndex', () => {
  it('solo mete reglas del juego y comunes, no notas ni el otro juego', () => {
    const files = {
      'rules/uboat.es.md': MD,
      'rules/corvette.es.md': MD,
      'rules/dudas.es.md': MD,
      'rules/componentes.es.md': MD,
    };
    const files2 = new Set(buildRulesIndex(files, 'uboat').map((s) => s.file));
    expect([...files2].sort()).toEqual(['componentes', 'uboat']);
  });
});

describe('splitBlocks', () => {
  it('reconoce títulos, listas y tablas', () => {
    const kinds = splitBlocks(
      '## T\n\n- a\n- b\n\n| x | y |\n|---|---|\n| 1 | 2 |\n\ntexto',
    ).map((b) => b.kind);
    expect(kinds).toEqual(['heading', 'list', 'table', 'p']);
  });
});

describe('translateResult', () => {
  it('traduce con plantilla y deja igual lo que no conoce', () => {
    expect(translateResult('U-Boat moves to E5')).toBe('El U-Boat avanza al hex E5');
    expect(translateResult('Torpedo vs M1, range 3, side, needs 5+: hit')).toContain(
      'costado',
    );
    expect(translateResult('Frase rara')).toBe('Frase rara');
    expect(translateResult('C1 escort dice (2/5)')).toBe('Dados de la escolta C1');
  });
});

describe('translateResult de Corvette', () => {
  it('traduce frases y motivos de tirada del motor de Corvette', () => {
    expect(translateResult('Corvette moves to E5')).toBe('La corbeta avanza al hex E5');
    expect(translateResult('U2 torpedoes at CORVETTE')).toBe(
      'Torpedos de U2 contra CORVETTE',
    );
    expect(translateResult('The Corvette was sunk (damage roll 2)')).toBe(
      'Hunden tu corbeta',
    );
  });
});
