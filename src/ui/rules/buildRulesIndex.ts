import type { ContentFiles } from '../../auth/content.types';
import type { GameId } from '../game/GameSession.types';
import type { Section } from './Section.types';
import { parseSections } from './parseSections';

// Solo reglas y tablas del juego (y los componentes comunes). Notas internas, dudas y
// transcripciones de imágenes se quedan fuera del panel.
const RULE_FILE = /^rules\/([^/]+)\.es\.md$/;

function fileKey(path: string, game: GameId): string | null {
  const key = RULE_FILE.exec(path)?.[1];
  const wanted = [game, `tablas-${game}`, `${game}-misiones`, 'componentes'];
  return key && wanted.includes(key) ? key : null;
}

/** Secciones de reglas de un juego (más las comunes), en el orden de los archivos. */
export function buildRulesIndex(files: ContentFiles, game: GameId): readonly Section[] {
  return Object.entries(files)
    .flatMap(([path, text]) => {
      const key = fileKey(path, game);
      return key ? parseSections(key, text) : [];
    })
    .sort((a, b) => a.file.localeCompare(b.file));
}
