import type { Dice } from '../../../engine';
import {
  applyAction,
  legalActions,
  resolveAutomatic,
  serializeState,
  type GameState,
} from '../../../games/corvette';
import { t } from '../../i18n/t';
import { tDyn } from '../../i18n/tDyn';
import type {
  ActionOption,
  GameSession,
  GameView,
  PerformResult,
} from '../GameSession.types';
import { translateResult } from '../translateResult';
import { corvetteMap } from './corvetteMap';
import { corvetteStatus } from './corvetteStatus';
import { describeCorvetteAction } from './describeCorvetteAction';

const keyOf = (action: unknown): string => JSON.stringify(action);

/** Envuelve el estado del motor de Corvette en el contrato `GameSession` de la UI. */
export function wrapCorvetteState(state: GameState): GameSession {
  return {
    game: 'corvette',
    missionId: state.data.mission.id,
    options(): readonly ActionOption[] {
      return legalActions(state).map((a) => ({
        key: keyOf(a),
        ...describeCorvetteAction(a),
      }));
    },
    perform(key: string, dice: Dice): PerformResult {
      const action = legalActions(state).find((a) => keyOf(a) === key);
      const result = action ? applyAction(state, action, dice) : null;
      if (!result?.ok) return { ok: false, message: t('play.illegal') };
      return { ok: true, session: wrapCorvetteState(result.state) };
    },
    advance: (dice: Dice) => wrapCorvetteState(resolveAutomatic(state, dice)),
    view(): GameView {
      return {
        turn: state.turn,
        phaseLabel: tDyn(`corvette.phase.${state.phase}`),
        map: corvetteMap(state),
        status: corvetteStatus(state),
        events: state.events,
        outcome: state.status,
        endReason: state.endReason ? translateResult(state.endReason) : null,
      };
    },
    serialize: () => serializeState(state),
  };
}
