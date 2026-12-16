import type { Section } from './Section.types';

function fold(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function score(section: Section, terms: readonly string[]): number {
  const title = fold(section.title);
  const body = fold(section.body);
  if (!terms.every((term) => title.includes(term) || body.includes(term))) return 0;
  return 1 + terms.filter((term) => title.includes(term)).length * 10;
}

/** Busca sin tildes ni mayúsculas; cada palabra debe aparecer. Los títulos pesan más. */
export function searchSections(
  sections: readonly Section[],
  query: string,
): readonly Section[] {
  const terms = fold(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return sections;
  return sections
    .map((section) => ({ section, points: score(section, terms) }))
    .filter((hit) => hit.points > 0)
    .sort((a, b) => b.points - a.points)
    .map((hit) => hit.section);
}
