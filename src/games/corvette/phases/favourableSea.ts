import { logEvent, type Dice } from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { merchantPhase } from './merchantPhase';
import { merchantWouldCollide } from './merchantWouldCollide';

/**
 * "Favourable sea conditions" (p. 24): repetir la fase de mercantes, para todos a la vez. Es
 * opcional (vídeo 43:42-43:58). DUDA-MOTOR-C 2: el motor la hace siempre, salvo que algún
 * mercante chocaría con la corbeta, que es el único motivo para declinar que da el vídeo.
 */
export function favourableSea(state: GameState, dice: Dice): GameState {
  if (merchantWouldCollide(state)) {
    return logEvent(
      state,
      RULES.events,
      'Favourable sea declined: a merchant would hit the Corvette',
    );
  }
  return merchantPhase(
    logEvent(state, RULES.events, 'Favourable sea: merchants move again'),
    dice,
  );
}
