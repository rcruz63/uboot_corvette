import type { Section } from './Section.types';
import { slugify } from './slugify';

interface Draft {
  title: string;
  lines: string[];
}

const TOP_HEADING = /^#{1,2} (.+)$/;

function toSection(file: string, draft: Draft): Section {
  const body = draft.lines.join('\n').trim();
  return { id: `${file}#${slugify(draft.title)}`, file, title: draft.title, body };
}

function addLine(drafts: Draft[], line: string): Draft[] {
  const heading = TOP_HEADING.exec(line);
  if (heading) return [...drafts, { title: heading[1] as string, lines: [] }];
  const last = drafts[drafts.length - 1];
  last?.lines.push(line);
  return drafts;
}

/**
 * Parte un archivo de reglas por sus títulos `#` y `##`. Los `###` quedan dentro de su sección:
 * así "enlazar una regla" lleva al apartado completo, con sus subapartados.
 */
export function parseSections(file: string, markdown: string): readonly Section[] {
  return markdown
    .split('\n')
    .reduce(addLine, [] as Draft[])
    .map((draft) => toSection(file, draft))
    .filter((section) => section.body.length > 0);
}
