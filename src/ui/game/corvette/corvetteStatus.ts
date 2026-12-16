import type { GameState } from '../../../games/corvette';
import { t } from '../../i18n/t';
import { tDyn } from '../../i18n/tDyn';
import type { StatusRow } from '../GameSession.types';

function damageText(state: GameState): string {
  const { corvette } = state;
  const found = [
    corvette.engineDamaged && 'engine',
    corvette.gunDamaged && 'gun',
    corvette.aaDamaged[0] && 'aa1',
    corvette.aaDamaged[1] && 'aa2',
  ].filter((key): key is string => typeof key === 'string');
  return found.length > 0
    ? found.map((k) => tDyn(`corvette.damage.${k}`)).join(', ')
    : t('corvette.status.none');
}

function crewText(state: GameState): string {
  return Object.entries(state.corvette.crew)
    .map(
      ([role, alive]) =>
        `${tDyn(`corvette.crew.${role}`)}${alive ? '' : ` (${t('corvette.crew.dead')})`}`,
    )
    .join(', ');
}

/** Hoja de registro de la corbeta (casco, averías, tripulación, track DL0). */
export function corvetteStatus(state: GameState): readonly StatusRow[] {
  return [
    { label: t('corvette.status.ap'), value: state.ap === null ? '—' : String(state.ap) },
    {
      label: t('corvette.status.hull'),
      value: `${state.corvette.hull} / 3`,
      alert: state.corvette.hull >= 2,
    },
    { label: t('corvette.status.damage'), value: damageText(state) },
    { label: t('corvette.status.crew'), value: crewText(state) },
    { label: t('corvette.status.dl0'), value: String(state.dl0) },
    { label: t('corvette.status.escaped'), value: String(state.escaped) },
    {
      label: t('corvette.status.rescued'),
      value: state.rescued ? t('corvette.status.yes') : t('corvette.status.no'),
    },
  ];
}
