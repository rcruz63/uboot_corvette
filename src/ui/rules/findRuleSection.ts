import type { Section } from './Section.types';
import { CORVETTE_RULE_LINKS } from './ruleLinks.corvette';
import { UBOAT_RULE_LINKS } from './ruleLinks.uboat';

const LINKS = { ...UBOAT_RULE_LINKS, ...CORVETTE_RULE_LINKS };

/** Sección del panel que explica una regla del registro; `undefined` si falta el enlace. */
export function findRuleSection(
  ruleId: string,
  sections: readonly Section[],
): Section | undefined {
  const link = LINKS[ruleId];
  if (!link) return undefined;
  const [file, prefix] = link;
  return sections.find((s) => s.file === file && s.title.startsWith(prefix));
}
