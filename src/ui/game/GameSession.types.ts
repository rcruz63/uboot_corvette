import type { Dice, GameEvent } from '../../engine';

// Contrato entre la UI y cada juego. La UI solo conoce esto: muestra el estado (`view`),
// ofrece las acciones legales (`options`) y las envía (`perform`). Las reglas viven en el motor.

export type GameId = 'uboat' | 'corvette';

export interface ActionOption {
  /** Identificador estable de la acción dentro del estado actual. */
  readonly key: string;
  readonly label: string;
  /** Agrupa los botones de la barra de acciones. */
  readonly group: string;
}

export type TokenKind = 'uboat' | 'merchant' | 'corvette' | 'destroyer' | 'plane';

export interface Token {
  readonly id: string;
  readonly kind: TokenKind;
  /** Id del hex en la rejilla del libro, p. ej. "E5". */
  readonly hex: string;
  /** Arista 1-6 (1 = norte, sentido horario) o null si la ficha no tiene orientación. */
  readonly facing: number | null;
  readonly damaged: boolean;
  readonly label: string;
}

export interface MapView {
  readonly cols: number;
  readonly rows: number;
  /** Hexes que existen (mapas no rectangulares, como los de Corvette). Sin esto, cols x rows. */
  readonly hexes?: readonly string[];
  readonly land: readonly string[];
  readonly shallow: readonly string[];
  readonly anchor: string | null;
  readonly exit: string | null;
  readonly target: string | null;
  readonly routes: readonly (readonly string[])[];
  readonly tokens: readonly Token[];
}

export interface StatusRow {
  readonly label: string;
  readonly value: string;
  readonly alert?: boolean;
}

export interface GameView {
  readonly turn: number;
  readonly phaseLabel: string;
  readonly map: MapView;
  readonly status: readonly StatusRow[];
  readonly events: readonly GameEvent[];
  readonly outcome: 'playing' | 'won' | 'lost';
  readonly endReason: string | null;
}

export type PerformResult =
  | { readonly ok: true; readonly session: GameSession }
  | { readonly ok: false; readonly message: string };

/** Una partida en curso. Inmutable: cada paso devuelve otra sesión. */
export interface GameSession {
  readonly game: GameId;
  readonly missionId: number;
  options(): readonly ActionOption[];
  /** Puede lanzar `DiceRequestError` con dados manuales: nada cambia y se reintenta. */
  perform(key: string, dice: Dice): PerformResult;
  /** Juega las fases automáticas (`resolveAutomatic`). Puede lanzar `DiceRequestError`. */
  advance(dice: Dice): GameSession;
  view(): GameView;
  serialize(): string;
}
