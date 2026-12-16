import type { Dice } from '../../../engine';
import {
  applyAction,
  legalActions,
  resolveAutomatic,
  serializeState,
  type GameState,
} from '../../../games/uboat';
import { translateResult } from '../translateResult';
import { t } from '../../i18n/t';
import { tDyn } from '../../i18n/tDyn';
import type {
  ActionOption,
  GameSession,
  GameView,
  PerformResult,
} from '../GameSession.types';
import { describeUboatAction } from './describeUboatAction';
import { uboatMap } from './uboatMap';
import { uboatStatus } from './uboatStatus';

export function wrapUboatState(state: GameState): GameSession {
  const keyOf = (action: unknown): string => JSON.stringify(action);
  return {
    game: 'uboat',
    missionId: state.data.mission.id,
    options(): readonly ActionOption[] {
      return legalActions(state).map((action) => ({
        key: keyOf(action),
        ...describeUboatAction(action),
      }));
    },
    perform(key: string, dice: Dice): PerformResult {
      const action = legalActions(state).find((a) => keyOf(a) === key);
      if (!action) return { ok: false, message: t('play.illegal') };
      const result = applyAction(state, action, dice);
      if (!result.ok) return { ok: false, message: t('play.illegal') };
      return { ok: true, session: wrapUboatState(result.state) };
    },
    advance: (dice: Dice) => wrapUboatState(resolveAutomatic(state, dice)),
    view(): GameView {
      return {
        turn: state.turn,
        phaseLabel: tDyn(`uboat.phase.${state.phase}`),
        map: uboatMap(state),
        status: uboatStatus(state),
        events: state.events,
        outcome: state.status,
        endReason: state.endReason ? translateResult(state.endReason) : null,
      };
    },
    serialize: () => serializeState(state),
  };
}
