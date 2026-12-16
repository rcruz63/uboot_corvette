import type { MapView } from '../game/GameSession.types';
import { DIRECTION_NAMES } from '../i18n/dirs';
import { t } from '../i18n/t';

/** Lista de posiciones en texto: lo que lee un lector de pantalla en lugar del dibujo. */
export function describeMap(map: MapView): readonly string[] {
  return map.tokens.map((token) => {
    const facing =
      token.facing === null
        ? ''
        : `, ${t('map.facing', { dir: DIRECTION_NAMES[token.facing as 1] })}`;
    return `${token.label}: ${token.hex}${facing}`;
  });
}
