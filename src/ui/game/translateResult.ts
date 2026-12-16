import { EVENT_PATTERNS } from './eventPatterns';
import { EVENT_WORDS } from './eventWords';

function word(group: string | undefined): string {
  if (group === undefined) return '';
  return EVENT_WORDS[group] ?? group;
}

/**
 * Traduce una frase del motor con las plantillas del catálogo. Si no hay plantilla se muestra
 * tal cual (no se inventa nada). Sirve para eventos y para el motivo del final de partida.
 */
export function translateResult(text: string): string {
  const match = EVENT_PATTERNS.map(([pattern, template]) => ({
    found: pattern.exec(text),
    template,
  })).find((m) => m.found !== null);
  if (!match?.found) return text;
  const groups = match.found.slice(1);
  return match.template.replace(/\$(\d)/g, (_, n: string) => word(groups[Number(n) - 1]));
}
