import type { GameState } from '../../../games/uboat';
import type { StatusRow } from '../GameSession.types';
import { t } from '../../i18n/t';
import { tDyn } from '../../i18n/tDyn';

function tubesText(state: GameState): string {
  return state.sub.tubes
    .map((tube, i) => `${i + 1}: ${tDyn(`uboat.tube.${tube}`)}`)
    .join(' · ');
}

function damageText(state: GameState): string {
  const { sub } = state;
  const found = [
    sub.engineDamaged && t('uboat.damage.engine'),
    sub.flakDamaged && t('uboat.damage.flak'),
    sub.deckGunDamaged && t('uboat.damage.deckGun'),
  ].filter(Boolean);
  return found.length > 0 ? found.join(', ') : t('uboat.status.none');
}

function crewText(state: GameState): string {
  return Object.entries(state.sub.crew)
    .map(
      ([role, alive]) =>
        `${tDyn(`uboat.crew.${role}`)}${alive ? '' : ` (${t('uboat.crew.dead')})`}`,
    )
    .join(', ');
}

/** Filas del panel de estado (hoja de registro del libro, p. 5 y 25). */
export function uboatStatus(state: GameState): readonly StatusRow[] {
  const { sub } = state;
  return [
    { label: t('uboat.status.ap'), value: state.ap === null ? '—' : String(state.ap) },
    {
      label: t('uboat.status.detection'),
      value: `${state.detection} / 3`,
      alert: state.detection >= 2,
    },
    { label: t('uboat.status.depth'), value: tDyn(`uboat.depth.${sub.depth}`) },
    { label: t('uboat.status.hull'), value: `${sub.hull} / 4`, alert: sub.hull >= 3 },
    { label: t('uboat.status.tubes'), value: tubesText(state) },
    { label: t('uboat.status.damage'), value: damageText(state) },
    { label: t('uboat.status.crew'), value: crewText(state) },
  ];
}
