import type { GameSession } from '../game/GameSession.types';
import type { DiceRequest, DiceSetup } from './DiceSetup.types';

/** Operación a medias: espera un dado que el jugador debe introducir. */
export type PendingOp =
  { readonly kind: 'advance' } | { readonly kind: 'perform'; readonly key: string };

/** Estado de la pantalla de partida (la lógica de reglas sigue en el motor). */
export interface PlayState {
  readonly session: GameSession;
  readonly dice: DiceSetup;
  /** Dado que falta (dados manuales); null si no se espera nada. */
  readonly request: DiceRequest | null;
  readonly pending: PendingOp | null;
  /** Aviso para el jugador (acción no válida, dado erróneo...). */
  readonly message: string | null;
}
